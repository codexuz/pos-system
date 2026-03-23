import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { detectIOS } from "@vkontakte/vkjs";
import "@vkontakte/vkui/dist/cssm/styles/themes.css";
import "./globals.css";
import { VKUIProvider } from "@/components/VKUIProvider";

export const metadata: Metadata = {
  title: "POS System — Carpet & Furniture Store",
  description: "Point of Sale system for carpet and furniture stores",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const platform = detectIOS(userAgent).isIOS ? "ios" : "android";

  return (
    <html lang="en" className="vkui">
      <body className="vkui__root">
        <VKUIProvider platform={platform}>{children}</VKUIProvider>
      </body>
    </html>
  );
}
