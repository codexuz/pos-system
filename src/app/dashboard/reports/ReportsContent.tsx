"use client";

import {
  Div,
  Title,
  CardGrid,
  ContentCard,
  Header,
  SimpleCell,
} from "@vkontakte/vkui";

export function ReportsContent() {
  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        Reports
      </Title>

      <CardGrid size="m">
        <ContentCard
          title="Daily Report"
          description="View today's sales and expenses"
        />
        <ContentCard
          title="Weekly Report"
          description="Last 7 days overview"
        />
        <ContentCard
          title="Monthly Report"
          description="This month's performance"
        />
      </CardGrid>

      <Header size="s" style={{ marginTop: 24 }}>
        Summary
      </Header>
      <SimpleCell after="$0.00">Total Sales</SimpleCell>
      <SimpleCell after="$0.00">Total Expenses</SimpleCell>
      <SimpleCell after="$0.00">Total Income</SimpleCell>
      <SimpleCell after="$0.00" style={{ fontWeight: 600 }}>Net Profit</SimpleCell>
    </Div>
  );
}
