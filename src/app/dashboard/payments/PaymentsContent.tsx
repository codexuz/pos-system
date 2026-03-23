"use client";

import {
  Div,
  Title,
  SimpleCell,
  Placeholder,
  Header,
  Flex,
  Text,
} from "@vkontakte/vkui";
import { Icon28MoneyWadOutline } from "@vkontakte/icons";

interface Payment {
  id: string;
  amount: string;
  paymentMethod: string;
  notes: string | null;
  createdAt: Date;
  sale: { id: string } | null;
}

interface PaymentsContentProps {
  initialPayments: Payment[];
}

export function PaymentsContent({ initialPayments }: PaymentsContentProps) {
  const totalPayments = initialPayments.reduce((sum, p) => sum + parseFloat(p.amount), 0);

  return (
    <Div>
      <Flex align="center" justify="space-between" style={{ marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <Title level="2">Payments</Title>
        <Text weight="2">Total: ${totalPayments.toFixed(2)}</Text>
      </Flex>

      <Header size="s">Payment History</Header>

      {initialPayments.length === 0 ? (
        <Placeholder icon={<Icon28MoneyWadOutline width={56} height={56} />} title="No payments">
          Payments will appear here when sales are completed.
        </Placeholder>
      ) : (
        initialPayments.map((payment) => (
          <SimpleCell
            key={payment.id}
            after={<Text weight="2">${payment.amount}</Text>}
            subtitle={[payment.paymentMethod, payment.notes, new Date(payment.createdAt).toLocaleString()].filter(Boolean).join(" · ")}
          >
            {payment.sale ? `Payment for Sale #${payment.sale.id.slice(0, 8)}` : "Payment"}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
