import { getPayments } from "@/app/actions/payments";
import { PaymentsContent } from "./PaymentsContent";

export default async function PaymentsPage() {
  const payments = await getPayments();
  return <PaymentsContent initialPayments={payments} />;
}
