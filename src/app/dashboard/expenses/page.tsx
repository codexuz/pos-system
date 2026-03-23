import { getExpenses, getExpenseCategories } from "@/app/actions/expenses";
import { ExpensesContent } from "./ExpensesContent";

export default async function ExpensesPage() {
  const [expenses, categories] = await Promise.all([
    getExpenses(),
    getExpenseCategories(),
  ]);

  return <ExpensesContent initialExpenses={expenses} categories={categories} />;
}
