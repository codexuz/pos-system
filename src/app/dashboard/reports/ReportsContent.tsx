"use client";

import {
  Div,
  Title,
  CardGrid,
  ContentCard,
  Header,
  SimpleCell,
} from "@vkontakte/vkui";

interface ReportsContentProps {
  reportData: {
    totalSales: string;
    totalExpenses: string;
    totalIncome: string;
    netProfit: string;
  };
}

export function ReportsContent({ reportData }: ReportsContentProps) {
  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        Reports
      </Title>

      <CardGrid size="m">
        <ContentCard
          title="Total Sales"
          description={`$${reportData.totalSales}`}
        />
        <ContentCard
          title="Total Expenses"
          description={`$${reportData.totalExpenses}`}
        />
        <ContentCard
          title="Total Income"
          description={`$${reportData.totalIncome}`}
        />
      </CardGrid>

      <Header size="s" style={{ marginTop: 24 }}>
        Summary
      </Header>
      <SimpleCell after={`$${reportData.totalSales}`}>Total Sales</SimpleCell>
      <SimpleCell after={`$${reportData.totalExpenses}`}>Total Expenses</SimpleCell>
      <SimpleCell after={`$${reportData.totalIncome}`}>Total Income</SimpleCell>
      <SimpleCell after={`$${reportData.netProfit}`} style={{ fontWeight: 600 }}>Net Profit</SimpleCell>
    </Div>
  );
}
