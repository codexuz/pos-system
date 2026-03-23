"use server";

import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { payments } from "../../../schema";

export async function getPayments() {
  const session = await getSession();
  if (!session?.tenantId) return [];

  return db.query.payments.findMany({
    where: eq(payments.tenantId, session.tenantId),
    with: {
      sale: true,
    },
    orderBy: (payments, { desc }) => [desc(payments.createdAt)],
  });
}
