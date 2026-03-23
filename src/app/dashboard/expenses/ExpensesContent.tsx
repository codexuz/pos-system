"use client";

import { useState } from "react";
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
} from "@vkontakte/vkui";
import { Icon28ListAddOutline, Icon28AddOutline } from "@vkontakte/icons";

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  createdAt: string;
}

const expenseCategories = [
  { label: "Rent", value: "rent" },
  { label: "Utilities", value: "utilities" },
  { label: "Salaries", value: "salaries" },
  { label: "Transport", value: "transport" },
  { label: "Supplies", value: "supplies" },
  { label: "Other", value: "other" },
];

export function ExpensesContent() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ amount: "", category: "other", description: "" });

  const handleAdd = () => {
    if (!form.amount) return;
    setExpenses((prev) => [
      {
        id: crypto.randomUUID(),
        amount: parseFloat(form.amount),
        category: form.category,
        description: form.description,
        createdAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
    setForm({ amount: "", category: "other", description: "" });
    setModalOpen(false);
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-expense" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-expense" header={<ModalPageHeader>Add Expense</ModalPageHeader>}>
        <FormLayoutGroup>
          <FormItem top="Amount">
            <Input
              type="number"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0.00"
            />
          </FormItem>
          <FormItem top="Category">
            <Select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={expenseCategories}
            />
          </FormItem>
          <FormItem top="Description">
            <Input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="What was this expense for?"
            />
          </FormItem>
          <FormItem>
            <Button size="l" stretched onClick={handleAdd}>
              Record Expense
            </Button>
          </FormItem>
        </FormLayoutGroup>
        <Spacing size={16} />
      </ModalPage>
    </ModalRoot>
  );

  return (
    <Div>
      {modal}
      <Flex align="center" justify="space-between" style={{ marginBottom: 16 }}>
        <Title level="2">Expenses</Title>
        <Button before={<Icon28AddOutline />} size="m" onClick={() => setModalOpen(true)}>
          Add Expense
        </Button>
      </Flex>

      <Header size="s">Total: ${totalExpenses.toFixed(2)}</Header>

      {expenses.length === 0 ? (
        <Placeholder icon={<Icon28ListAddOutline width={56} height={56} />} title="No expenses">
          Record your business expenses here.
        </Placeholder>
      ) : (
        expenses.map((expense) => (
          <SimpleCell
            key={expense.id}
            after={<Text weight="2">${expense.amount.toFixed(2)}</Text>}
            subtitle={`${expense.category} · ${expense.createdAt}`}
          >
            {expense.description || expense.category}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
