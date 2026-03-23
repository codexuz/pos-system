"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import NextLink from "next/link";
import {
  SplitLayout,
  SplitCol,
  Panel,
  PanelHeader,
  Group,
  Cell,
  Flex,
  Title,
  Text,
  Avatar,
  Separator,
  Button,
} from "@vkontakte/vkui";
import {
  Icon28GridLayoutOutline,
  Icon28ShoppingCartOutline,
  Icon28UsersOutline,
  Icon28SettingsOutline,
  Icon28MoneyWadOutline,
  Icon28ListAddOutline,
  Icon28StorefrontOutline,
  Icon28StatisticsOutline,
  Icon28DoorArrowRightOutline,
  Icon28CubeBoxOutline,
  Icon28MenuOutline,
} from "@vkontakte/icons";
import { logoutAction } from "@/app/actions/auth";

interface DashboardShellProps {
  children: React.ReactNode;
  userName: string;
  userRole: string;
  language: string;
}

const navItems = [
  { href: "/dashboard", icon: Icon28GridLayoutOutline, label: "Dashboard" },
  { href: "/dashboard/products", icon: Icon28CubeBoxOutline, label: "Products" },
  { href: "/dashboard/sales", icon: Icon28ShoppingCartOutline, label: "Sales" },
  { href: "/dashboard/clients", icon: Icon28UsersOutline, label: "Clients" },
  { href: "/dashboard/inventory", icon: Icon28StorefrontOutline, label: "Inventory" },
  { href: "/dashboard/payments", icon: Icon28MoneyWadOutline, label: "Payments" },
  { href: "/dashboard/expenses", icon: Icon28ListAddOutline, label: "Expenses" },
  { href: "/dashboard/reports", icon: Icon28StatisticsOutline, label: "Reports" },
  { href: "/dashboard/settings", icon: Icon28SettingsOutline, label: "Settings" },
];

export function DashboardShell({ children, userName, userRole }: DashboardShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebar = (
    <Group>
      <Flex direction="column" align="center" style={{ padding: "16px 0" }}>
        <Avatar size={48} initials={userName.charAt(0).toUpperCase()} />
        <Title level="3" style={{ marginTop: 8 }}>{userName}</Title>
        <Text style={{ color: "var(--vkui--color_text_secondary)", textTransform: "capitalize" }}>
          {userRole.replace("_", " ")}
        </Text>
      </Flex>
      <Separator />
      {navItems.map((item) => (
        <NextLink key={item.href} href={item.href} style={{ textDecoration: "none" }}>
          <Cell
            before={<item.icon />}
            onClick={() => setSidebarOpen(false)}
            style={{
              backgroundColor: pathname === item.href
                ? "var(--vkui--color_background_secondary)"
                : undefined,
            }}
          >
            {item.label}
          </Cell>
        </NextLink>
      ))}
      <Separator />
      <form action={logoutAction}>
        <Cell before={<Icon28DoorArrowRightOutline />}>
          <Button mode="tertiary" type="submit" stretched align="left">
            Logout
          </Button>
        </Cell>
      </form>
    </Group>
  );

  return (
    <SplitLayout
      header={false}
      style={{ minHeight: "100vh" }}
    >
      {/* Desktop sidebar */}
      <SplitCol
        fixed
        width={280}
        maxWidth={280}
        style={{
          display: sidebarOpen ? "block" : undefined,
        }}
        className="desktop-sidebar"
      >
        <Panel>
          <PanelHeader>POS System</PanelHeader>
          {sidebar}
        </Panel>
      </SplitCol>

      {/* Main content */}
      <SplitCol animate width="100%" stretchedOnMobile>
        <Panel>
          <PanelHeader
            before={
              <div className="mobile-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
                <Icon28MenuOutline />
              </div>
            }
          >
            POS System
          </PanelHeader>
          <Group style={{ minHeight: "calc(100vh - 56px)" }}>
            {children}
          </Group>
        </Panel>
      </SplitCol>
    </SplitLayout>
  );
}
