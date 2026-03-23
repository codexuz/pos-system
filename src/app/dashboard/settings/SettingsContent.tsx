"use client";

import {
  Div,
  Title,
  Group,
  Header,
  SimpleCell,
  Select,
  FormItem,
  Avatar,
  Separator,
  InfoRow,
} from "@vkontakte/vkui";
import {
  Icon28GlobeOutline,
  Icon28UserCircleOutline,
  Icon28StorefrontOutline,
} from "@vkontakte/icons";

interface SettingsContentProps {
  userName: string;
  userPhone: string;
  userRole: string;
  language: string;
}

export function SettingsContent({
  userName,
  userPhone,
  userRole,
  language,
}: SettingsContentProps) {
  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        Settings
      </Title>

      <Group header={<Header size="s" before={<Icon28UserCircleOutline />}>Profile</Header>}>
        <SimpleCell>
          <InfoRow header="Name">{userName}</InfoRow>
        </SimpleCell>
        <SimpleCell>
          <InfoRow header="Phone">{userPhone}</InfoRow>
        </SimpleCell>
        <SimpleCell>
          <InfoRow header="Role" style={{ textTransform: "capitalize" }}>
            {userRole.replace("_", " ")}
          </InfoRow>
        </SimpleCell>
      </Group>

      <Separator />

      <Group header={<Header size="s" before={<Icon28GlobeOutline />}>Language</Header>}>
        <FormItem>
          <Select
            defaultValue={language}
            options={[
              { label: "English", value: "en" },
              { label: "Русский", value: "ru" },
              { label: "O'zbek", value: "uz" },
            ]}
          />
        </FormItem>
      </Group>

      <Separator />

      <Group header={<Header size="s" before={<Icon28StorefrontOutline />}>Store</Header>}>
        <SimpleCell>
          <InfoRow header="Subscription">Trial</InfoRow>
        </SimpleCell>
        <SimpleCell>
          <InfoRow header="Branches">1</InfoRow>
        </SimpleCell>
        <SimpleCell>
          <InfoRow header="Staff Members">1</InfoRow>
        </SimpleCell>
      </Group>
    </Div>
  );
}
