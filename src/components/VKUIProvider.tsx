"use client";

import {
  AdaptivityProvider,
  AppRoot,
  ConfigProvider,
  type ConfigProviderProps,
} from "@vkontakte/vkui";

type LayoutProps = Pick<ConfigProviderProps, "platform"> &
  React.PropsWithChildren;

export function VKUIProvider({ platform, children }: LayoutProps) {
  return (
    <ConfigProvider platform={platform}>
      <AdaptivityProvider>
        <AppRoot>{children}</AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
}
