"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { createSession, destroySession } from "@/lib/auth";
import { db } from "@/lib/db";
import { tenants, users } from "../../../schema";
import { redirect } from "next/navigation";

export async function loginAction(
  _prevState: { error?: string } | null,
  formData: FormData
) {
  const phone = formData.get("phone") as string;
  const password = formData.get("password") as string;

  if (!phone || !password) {
    return { error: "phoneRequired" };
  }

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.phone, phone))
    .limit(1);

  if (!user) {
    return { error: "loginError" };
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return { error: "loginError" };
  }

  await createSession({
    userId: user.id,
    phone: user.phone,
    fullName: user.fullName,
    role: user.role,
    tenantId: user.tenantId ?? undefined,
    branchId: user.branchId ?? undefined,
    language: user.language,
  });

  redirect("/dashboard");
}

export async function registerAction(
  _prevState: { error?: string } | null,
  formData: FormData
) {
  const phone = formData.get("phone") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;
  const fullName = formData.get("fullName") as string;
  const storeName = formData.get("storeName") as string;
  const language = (formData.get("language") as string) || "en";

  if (!phone) return { error: "phoneRequired" };
  if (!password) return { error: "passwordRequired" };
  if (!fullName) return { error: "nameRequired" };
  if (password !== confirmPassword) return { error: "passwordMismatch" };

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.phone, phone))
    .limit(1);

  if (existing) {
    return { error: "registerError" };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const [tenant] = await db
    .insert(tenants)
    .values({
      name: storeName || `${fullName}'s Store`,
      ownerPhone: phone,
      language: language as "en" | "uz" | "ru",
    })
    .returning({ id: tenants.id });

  const [user] = await db
    .insert(users)
    .values({
      phone,
      passwordHash,
      fullName,
      role: "owner",
      tenantId: tenant.id,
      language: language as "en" | "uz" | "ru",
    })
    .returning();

  await createSession({
    userId: user.id,
    phone: user.phone,
    fullName: user.fullName,
    role: user.role,
    tenantId: user.tenantId ?? undefined,
    language: user.language,
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  await destroySession();
  redirect("/login");
}
