import { getSession } from "@/lib/auth";
import { getDashboardStats } from "@/app/actions/dashboard";
import { DashboardContent } from "./DashboardContent";

export default async function DashboardPage() {
  const session = await getSession();
  const stats = await getDashboardStats();

  return (
    <DashboardContent
      userName={session!.fullName}
      userRole={session!.role}
      stats={stats}
    />
  );
}
