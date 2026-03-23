import { getSession } from "@/lib/auth";
import { DashboardContent } from "./DashboardContent";

export default async function DashboardPage() {
  const session = await getSession();

  return (
    <DashboardContent
      userName={session!.fullName}
      userRole={session!.role}
    />
  );
}
