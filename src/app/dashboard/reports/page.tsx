import { getReportData } from "@/app/actions/dashboard";
import { ReportsContent } from "./ReportsContent";

export default async function ReportsPage() {
  const reportData = await getReportData();
  return <ReportsContent reportData={reportData} />;
}
