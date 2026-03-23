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
  Icon28MoreHorizontal,
} from "@vkontakte/icons";
import { logoutAction } from "@/app/actions/auth";

interface DashboardShellProps {
  children: React.ReactNode;
  userName: string;
  userRole: string;
  language: string;
}

const allNavItems = [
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

// Bottom nav shows 4 primary items + "More"
const bottomPrimaryItems = allNavItems.slice(0, 4);
const bottomMoreItems = allNavItems.slice(4);

export function DashboardShell({ children, userName, userRole }: DashboardShellProps) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isMoreActive = bottomMoreItems.some((item) => pathname === item.href);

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
      {allNavItems.map((item) => (
        <NextLink key={item.href} href={item.href} style={{ textDecoration: "none" }}>
          <Cell
            before={<item.icon />}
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
          <PanelHeader>POS System</PanelHeader>
          <Group className="dashboard-content-area" style={{ minHeight: "calc(100vh - 56px)" }}>
            {children}
          </Group>
        </Panel>
      </SplitCol>

      {/* Mobile/tablet bottom navigation */}
      <nav className="bottom-nav">
        <div className="bottom-nav-inner">
          {bottomPrimaryItems.map((item) => (
            <NextLink
              key={item.href}
              href={item.href}
              className={`bottom-nav-item ${pathname === item.href ? "bottom-nav-item--active" : ""}`}
              onClick={() => setMoreOpen(false)}
            >
              <item.icon />
              <span>{item.label}</span>
            </NextLink>
          ))}
          <button
            className={`bottom-nav-item ${isMoreActive ? "bottom-nav-item--active" : ""}`}
            onClick={() => setMoreOpen((v) => !v)}
            type="button"
          >
            <Icon28MoreHorizontal />
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* More panel overlay */}
      {moreOpen && (
        <>
          <div className="more-panel-overlay" onClick={() => setMoreOpen(false)} />
          <div className="more-panel">
            <Group>
              {bottomMoreItems.map((item) => (
                <NextLink key={item.href} href={item.href} style={{ textDecoration: "none" }}>
                  <Cell
                    before={<item.icon />}
                    onClick={() => setMoreOpen(false)}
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
          </div>
        </>
      )}
    </SplitLayout>
  );
}
