"use client";

import {
  CardGrid,
  ContentCard,
  Div,
  Title,
  Header,
  SimpleCell,
} from "@vkontakte/vkui";

interface DashboardContentProps {
  userName: string;
  userRole: string;
}

const stats = [
  {
    title: "Today's Sales",
    value: "0",
    subtitle: "No sales yet",
  },
  {
    title: "Revenue",
    value: "$0.00",
    subtitle: "Today's revenue",
  },
  {
    title: "Products",
    value: "0",
    subtitle: "Total products",
  },
  {
    title: "Clients",
    value: "0",
    subtitle: "Total clients",
  },
];

const recentActions = [
  "Welcome to your POS System! Start by adding products.",
  "Set up your store branches in Settings.",
  "Add your staff members to manage sales.",
  "Configure product categories and units.",
];

export function DashboardContent({ userName }: DashboardContentProps) {
  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        Welcome back, {userName}!
      </Title>

      <CardGrid size="m">
        {stats.map((stat) => (
          <ContentCard
            key={stat.title}
            overTitle={stat.subtitle}
            title={stat.title}
            description={stat.value}
          />
        ))}
      </CardGrid>

      <Header size="s" style={{ marginTop: 24 }}>
        Getting Started
      </Header>
      <Div>
        {recentActions.map((action, i) => (
          <SimpleCell key={i} multiline>
            {i + 1}. {action}
          </SimpleCell>
        ))}
      </Div>
    </Div>
  );
}
