"use server";

import { eq, and, gte, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { sales, products, clients, transactions } from "../../../schema";

export async function getDashboardStats() {
  const session = await getSession();
  if (!session?.tenantId) {
    return { todaySales: 0, todayRevenue: "0.00", todayExpenses: "0.00", totalProducts: 0, totalClients: 0 };
  }

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const [todaySalesResult] = await db
    .select({
      count: sql<number>`count(*)::int`,
      total: sql<string>`coalesce(sum(${sales.finalAmount}), 0)`,
    })
    .from(sales)
    .where(
      and(
        eq(sales.tenantId, session.tenantId),
        gte(sales.createdAt, todayStart)
      )
    );

  const [todayExpensesResult] = await db
    .select({
      total: sql<string>`coalesce(sum(${transactions.amount}), 0)`,
    })
    .from(transactions)
    .where(
      and(
        eq(transactions.tenantId, session.tenantId),
        eq(transactions.type, "expense"),
        gte(transactions.createdAt, todayStart)
      )
    );

  const [productsResult] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products)
    .where(eq(products.tenantId, session.tenantId));

  const [clientsResult] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(clients)
    .where(eq(clients.tenantId, session.tenantId));

  return {
    todaySales: todaySalesResult?.count ?? 0,
    todayRevenue: todaySalesResult?.total ?? "0.00",
    todayExpenses: todayExpensesResult?.total ?? "0.00",
    totalProducts: productsResult?.count ?? 0,
    totalClients: clientsResult?.count ?? 0,
  };
}

export async function getReportData() {
  const session = await getSession();
  if (!session?.tenantId) {
    return { totalSales: "0.00", totalExpenses: "0.00", totalIncome: "0.00", netProfit: "0.00" };
  }

  const [salesResult] = await db
    .select({
      total: sql<string>`coalesce(sum(${sales.finalAmount}), 0)`,
    })
    .from(sales)
    .where(eq(sales.tenantId, session.tenantId));

  const [expensesResult] = await db
    .select({
      total: sql<string>`coalesce(sum(${transactions.amount}), 0)`,
    })
    .from(transactions)
    .where(
      and(
        eq(transactions.tenantId, session.tenantId),
        eq(transactions.type, "expense")
      )
    );

  const [incomeResult] = await db
    .select({
      total: sql<string>`coalesce(sum(${transactions.amount}), 0)`,
    })
    .from(transactions)
    .where(
      and(
        eq(transactions.tenantId, session.tenantId),
        eq(transactions.type, "income")
      )
    );

  const totalSales = parseFloat(salesResult?.total ?? "0");
  const totalExpenses = parseFloat(expensesResult?.total ?? "0");
  const totalIncome = parseFloat(incomeResult?.total ?? "0");

  return {
    totalSales: totalSales.toFixed(2),
    totalExpenses: totalExpenses.toFixed(2),
    totalIncome: (totalSales + totalIncome).toFixed(2),
    netProfit: (totalSales + totalIncome - totalExpenses).toFixed(2),
  };
}
