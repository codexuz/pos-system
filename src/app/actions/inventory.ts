"use server";

import { eq, and, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { inventory, products, branches } from "../../../schema";

export async function getInventory(search?: string) {
  const session = await getSession();
  if (!session?.tenantId) return [];

  const result = await db.query.inventory.findMany({
    with: {
      product: true,
      branch: true,
    },
    where: session.branchId
      ? eq(inventory.branchId, session.branchId)
      : undefined,
  });

  if (search) {
    return result.filter((item) =>
      item.product.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  return result;
}

export async function updateInventoryQuantity(
  productId: string,
  branchId: string,
  quantity: number,
  minQuantity?: number
) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  // Upsert inventory record
  const [existing] = await db
    .select()
    .from(inventory)
    .where(
      and(eq(inventory.productId, productId), eq(inventory.branchId, branchId))
    )
    .limit(1);

  if (existing) {
    const [updated] = await db
      .update(inventory)
      .set({
        quantity: quantity.toString(),
        minQuantity: minQuantity?.toString() ?? existing.minQuantity,
        updatedAt: new Date(),
      })
      .where(eq(inventory.id, existing.id))
      .returning();
    revalidatePath("/dashboard/inventory");
    return { data: updated };
  } else {
    const [created] = await db
      .insert(inventory)
      .values({
        productId,
        branchId,
        quantity: quantity.toString(),
        minQuantity: minQuantity?.toString() ?? "0",
      })
      .returning();
    revalidatePath("/dashboard/inventory");
    return { data: created };
  }
}

export async function getBranches() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db
    .select()
    .from(branches)
    .where(eq(branches.tenantId, session.tenantId));
}

export async function getProductsForInventory() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db
    .select({ id: products.id, name: products.name })
    .from(products)
    .where(eq(products.tenantId, session.tenantId))
    .orderBy(products.name);
}
