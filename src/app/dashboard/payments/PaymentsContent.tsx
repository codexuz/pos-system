"use client";

import { useState } from "react";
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
  amount: number;
  method: string;
  saleId: string;
  createdAt: string;
}

export function PaymentsContent() {
  const [payments] = useState<Payment[]>([]);

  const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <Div>
      <Flex align="center" justify="space-between" style={{ marginBottom: 16 }}>
        <Title level="2">Payments</Title>
        <Text weight="2">Total: ${totalPayments.toFixed(2)}</Text>
      </Flex>

      <Header size="s">Payment History</Header>

      {payments.length === 0 ? (
        <Placeholder icon={<Icon28MoneyWadOutline width={56} height={56} />} title="No payments">
          Payments will appear here when sales are completed.
        </Placeholder>
      ) : (
        payments.map((payment) => (
          <SimpleCell
            key={payment.id}
            after={<Text weight="2">${payment.amount.toFixed(2)}</Text>}
            subtitle={`${payment.method} · ${payment.createdAt}`}
          >
            Payment for Sale #{payment.saleId.slice(0, 8)}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
