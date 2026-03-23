"use server";

import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { transactions, expenseCategories } from "../../../schema";

export async function getExpenses() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db.query.transactions.findMany({
    where: and(
      eq(transactions.tenantId, session.tenantId),
      eq(transactions.type, "expense")
    ),
    with: {
      expenseCategory: true,
    },
    orderBy: (transactions, { desc }) => [desc(transactions.createdAt)],
  });
}

export async function createExpense(formData: FormData) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const amount = formData.get("amount") as string;
  const description = (formData.get("description") as string) || undefined;
  const categoryId = (formData.get("categoryId") as string) || undefined;

  if (!amount) return { error: "Amount is required" };

  const branchId = session.branchId;
  if (!branchId) return { error: "No branch assigned" };

  const [expense] = await db
    .insert(transactions)
    .values({
      tenantId: session.tenantId,
      branchId,
      userId: session.userId,
      type: "expense",
      amount,
      expenseCategoryId: categoryId || null,
      description: description || null,
    })
    .returning();

  revalidatePath("/dashboard/expenses");
  revalidatePath("/dashboard");
  return { data: expense };
}

export async function getExpenseCategories() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db
    .select()
    .from(expenseCategories)
    .where(eq(expenseCategories.tenantId, session.tenantId));
}

export async function createExpenseCategory(name: string) {
  const session = await getSession();
  if (!session?.tenantId) return { error: "Unauthorized" };

  const [category] = await db
    .insert(expenseCategories)
    .values({ tenantId: session.tenantId, name })
    .returning();

  return { data: category };
}
