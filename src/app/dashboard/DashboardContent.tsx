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
  stats: {
    todaySales: number;
    todayRevenue: string;
    todayExpenses: string;
    totalProducts: number;
    totalClients: number;
  };
}

export function DashboardContent({ userName, stats }: DashboardContentProps) {
  const statCards = [
    { title: "Today's Sales", value: String(stats.todaySales), subtitle: "Sales today" },
    { title: "Revenue", value: `$${stats.todayRevenue}`, subtitle: "Today's revenue" },
    { title: "Expenses", value: `$${stats.todayExpenses}`, subtitle: "Today's expenses" },
    { title: "Products", value: String(stats.totalProducts), subtitle: "Total products" },
    { title: "Clients", value: String(stats.totalClients), subtitle: "Total clients" },
  ];

  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        Welcome back, {userName}!
      </Title>

      <CardGrid size="m">
        {statCards.map((stat) => (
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
        <SimpleCell multiline>1. Add your products in the Products section.</SimpleCell>
        <SimpleCell multiline>2. Set up your store branches in Settings.</SimpleCell>
        <SimpleCell multiline>3. Add your staff members to manage sales.</SimpleCell>
        <SimpleCell multiline>4. Start recording sales and tracking payments.</SimpleCell>
      </Div>
    </Div>
  );
}
