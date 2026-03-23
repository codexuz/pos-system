"use server";

import { eq, and, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  sales,
  saleItems,
  payments,
  products,
  inventory,
} from "../../../schema";

interface CartItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export async function createSale(data: {
  items: CartItem[];
  paymentMethod: "cash" | "card" | "transfer" | "other";
  clientId?: string;
  notes?: string;
  paidAmount?: number;
  discountAmount?: number;
}) {
  const session = await getSession();
  if (!session?.tenantId || !session.branchId) {
    if (!session?.tenantId) return { error: "Unauthorized" };
  }

  const totalAmount = data.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const discountAmount = data.discountAmount ?? 0;
  const finalAmount = totalAmount - discountAmount;
  const paidAmount = data.paidAmount ?? finalAmount;
  const paymentStatus =
    paidAmount >= finalAmount ? "paid" : paidAmount > 0 ? "partial" : "pending";

  const branchId = session.branchId;
  const sellerId = session.userId;

  if (!branchId) return { error: "No branch assigned. Please set up a branch first." };

  const [sale] = await db
    .insert(sales)
    .values({
      tenantId: session.tenantId!,
      branchId,
      sellerId,
      clientId: data.clientId || null,
      totalAmount: totalAmount.toFixed(2),
      discountAmount: discountAmount.toFixed(2),
      finalAmount: finalAmount.toFixed(2),
      paidAmount: paidAmount.toFixed(2),
      paymentStatus: paymentStatus as "pending" | "partial" | "paid",
      notes: data.notes || null,
    })
    .returning();

  // Insert sale items
  for (const item of data.items) {
    await db.insert(saleItems).values({
      saleId: sale.id,
      productId: item.productId,
      quantity: item.quantity.toString(),
      unitPrice: item.unitPrice.toFixed(2),
      totalPrice: (item.quantity * item.unitPrice).toFixed(2),
    });

    // Decrease inventory
    await db
      .update(inventory)
      .set({
        quantity: sql`${inventory.quantity} - ${item.quantity.toString()}`,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(inventory.productId, item.productId),
          eq(inventory.branchId, branchId)
        )
      );
  }

  // Create payment record
  if (paidAmount > 0) {
    await db.insert(payments).values({
      tenantId: session.tenantId!,
      saleId: sale.id,
      amount: paidAmount.toFixed(2),
      paymentMethod: data.paymentMethod,
    });
  }

  revalidatePath("/dashboard/sales");
  revalidatePath("/dashboard/payments");
  revalidatePath("/dashboard/inventory");
  revalidatePath("/dashboard");
  return { data: sale };
}

export async function getSales() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db.query.sales.findMany({
    where: eq(sales.tenantId, session.tenantId),
    with: {
      items: {
        with: { product: true },
      },
      client: true,
      seller: true,
      payments: true,
    },
    orderBy: (sales, { desc }) => [desc(sales.createdAt)],
  });
}

export async function getSaleableProducts() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db
    .select({
      id: products.id,
      name: products.name,
      sellingPrice: products.sellingPrice,
      sku: products.sku,
    })
    .from(products)
    .where(and(eq(products.tenantId, session.tenantId), eq(products.isActive, true)))
    .orderBy(products.name);
}
