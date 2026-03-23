"use server";

import { eq, and, ilike } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { clients } from "../../../schema";

export async function getClients(search?: string) {
  const session = await getSession();
  if (!session?.tenantId) return [];

  const conditions = [eq(clients.tenantId, session.tenantId)];
  if (search) {
    conditions.push(ilike(clients.fullName, `%${search}%`));
  }

  return db
    .select()
    .from(clients)
    .where(and(...conditions))
    .orderBy(clients.createdAt);
}

export async function createClient(formData: FormData) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const fullName = formData.get("fullName") as string;
  const phone = (formData.get("phone") as string) || undefined;
  const address = (formData.get("address") as string) || undefined;
  const notes = (formData.get("notes") as string) || undefined;

  if (!fullName) return { error: "Client name is required" };

  const [client] = await db
    .insert(clients)
    .values({
      tenantId: session.tenantId,
      fullName,
      phone: phone || null,
      address: address || null,
      notes: notes || null,
    })
    .returning();

  revalidatePath("/dashboard/clients");
  return { data: client };
}

export async function updateClient(id: string, formData: FormData) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const fullName = formData.get("fullName") as string;
  const phone = (formData.get("phone") as string) || undefined;
  const address = (formData.get("address") as string) || undefined;
  const notes = (formData.get("notes") as string) || undefined;

  const [client] = await db
    .update(clients)
    .set({
      fullName,
      phone: phone || null,
      address: address || null,
      notes: notes || null,
    })
    .where(and(eq(clients.id, id), eq(clients.tenantId, session.tenantId)))
    .returning();

  revalidatePath("/dashboard/clients");
  return { data: client };
}

export async function deleteClient(id: string) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  await db
    .delete(clients)
    .where(and(eq(clients.id, id), eq(clients.tenantId, session.tenantId)));

  revalidatePath("/dashboard/clients");
  return { success: true };
}
