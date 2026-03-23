"use server";

import { eq, and, ilike } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { products, categories, units } from "../../../schema";

export async function getProducts(search?: string) {
  const session = await getSession();
  if (!session?.tenantId) return [];

  const conditions = [eq(products.tenantId, session.tenantId)];
  if (search) {
    conditions.push(ilike(products.name, `%${search}%`));
  }

  return db
    .select()
    .from(products)
    .where(and(...conditions))
    .orderBy(products.createdAt);
}

export async function createProduct(formData: FormData) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const name = formData.get("name") as string;
  const description = (formData.get("description") as string) || undefined;
  const sku = (formData.get("sku") as string) || undefined;
  const barcode = (formData.get("barcode") as string) || undefined;
  const costPrice = (formData.get("costPrice") as string) || "0";
  const sellingPrice = (formData.get("sellingPrice") as string) || "0";
  const categoryId = (formData.get("categoryId") as string) || undefined;
  const unitId = (formData.get("unitId") as string) || undefined;

  if (!name) return { error: "Product name is required" };

  const [product] = await db
    .insert(products)
    .values({
      tenantId: session.tenantId,
      name,
      description,
      sku,
      barcode: barcode || null,
      costPrice,
      sellingPrice,
      categoryId: categoryId || null,
      unitId: unitId || null,
    })
    .returning();

  revalidatePath("/dashboard/products");
  return { data: product };
}

export async function updateProduct(id: string, formData: FormData) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const name = formData.get("name") as string;
  const description = (formData.get("description") as string) || undefined;
  const sku = (formData.get("sku") as string) || undefined;
  const barcode = (formData.get("barcode") as string) || undefined;
  const costPrice = (formData.get("costPrice") as string) || "0";
  const sellingPrice = (formData.get("sellingPrice") as string) || "0";
  const categoryId = (formData.get("categoryId") as string) || undefined;
  const unitId = (formData.get("unitId") as string) || undefined;

  const [product] = await db
    .update(products)
    .set({
      name,
      description,
      sku,
      barcode: barcode || null,
      costPrice,
      sellingPrice,
      categoryId: categoryId || null,
      unitId: unitId || null,
      updatedAt: new Date(),
    })
    .where(and(eq(products.id, id), eq(products.tenantId, session.tenantId)))
    .returning();

  revalidatePath("/dashboard/products");
  return { data: product };
}

export async function deleteProduct(id: string) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  await db
    .delete(products)
    .where(and(eq(products.id, id), eq(products.tenantId, session.tenantId)));

  revalidatePath("/dashboard/products");
  return { success: true };
}

export async function getCategories() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db
    .select()
    .from(categories)
    .where(eq(categories.tenantId, session.tenantId));
}

export async function createCategory(name: string) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const [category] = await db
    .insert(categories)
    .values({ tenantId: session.tenantId, name })
    .returning();

  return { data: category };
}

export async function getUnits() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db
    .select()
    .from(units)
    .where(eq(units.tenantId, session.tenantId));
}

export async function createUnit(name: string, shortName: string) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const [unit] = await db
    .insert(units)
    .values({ tenantId: session.tenantId, name, shortName })
    .returning();

  return { data: unit };
}
