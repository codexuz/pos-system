import { getSession } from "@/lib/auth";
import { SettingsContent } from "./SettingsContent";

export default async function SettingsPage() {
  const session = await getSession();

  return (
    <SettingsContent
      userName={session!.fullName}
      userPhone={session!.phone}
      userRole={session!.role}
      language={session!.language}
    />
  );
}
