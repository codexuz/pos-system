"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Div,
  Title,
  Button,
  SimpleCell,
  Flex,
  FormItem,
  Input,
  Select,
  FormLayoutGroup,
  ModalRoot,
  ModalPage,
  ModalPageHeader,
  Spacing,
  Placeholder,
  Text,
  Header,
  Spinner,
} from "@vkontakte/vkui";
import { Icon28ListAddOutline, Icon28AddOutline } from "@vkontakte/icons";
import { createExpense } from "@/app/actions/expenses";

interface Expense {
  id: string;
  amount: string;
  description: string | null;
  createdAt: Date;
  expenseCategory: { id: string; name: string } | null;
}

interface Category {
  id: string;
  name: string;
}

interface ExpensesContentProps {
  initialExpenses: Expense[];
  categories: Category[];
}

export function ExpensesContent({ initialExpenses, categories }: ExpensesContentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [modalOpen, setModalOpen] = useState(false);

  const totalExpenses = initialExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const categoryOptions = [
    { label: "Other", value: "" },
    ...categories.map((c) => ({ label: c.name, value: c.id })),
  ];

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await createExpense(formData);
      if (!result.error) {
        setModalOpen(false);
        router.refresh();
      }
    });
  };

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-expense" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-expense" header={<ModalPageHeader>Add Expense</ModalPageHeader>}>
        <form action={handleSubmit}>
          <FormLayoutGroup>
            <FormItem top="Amount">
              <Input type="number" name="amount" placeholder="0.00" step="0.01" required />
            </FormItem>
            {categoryOptions.length > 1 && (
              <FormItem top="Category">
                <Select name="categoryId" options={categoryOptions} />
              </FormItem>
            )}
            <FormItem top="Description">
              <Input name="description" placeholder="What was this expense for?" />
            </FormItem>
            <FormItem>
              <Button size="l" stretched type="submit" disabled={isPending}>
                {isPending ? <Spinner size="s" /> : "Record Expense"}
              </Button>
            </FormItem>
          </FormLayoutGroup>
        </form>
        <Spacing size={16} />
      </ModalPage>
    </ModalRoot>
  );

  return (
    <Div>
      {modal}
      <Flex align="center" justify="space-between" style={{ marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <Title level="2">Expenses</Title>
        <Button before={<Icon28AddOutline />} size="m" onClick={() => setModalOpen(true)}>
          Add Expense
        </Button>
      </Flex>

      <Header size="s">Total: ${totalExpenses.toFixed(2)}</Header>

      {initialExpenses.length === 0 ? (
        <Placeholder icon={<Icon28ListAddOutline width={56} height={56} />} title="No expenses">
          Record your business expenses here.
        </Placeholder>
      ) : (
        initialExpenses.map((expense) => (
          <SimpleCell
            key={expense.id}
            after={<Text weight="2">${expense.amount}</Text>}
            subtitle={`${expense.expenseCategory?.name || "Other"} · ${new Date(expense.createdAt).toLocaleString()}`}
          >
            {expense.description || expense.expenseCategory?.name || "Expense"}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
