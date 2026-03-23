import { getClients } from "@/app/actions/clients";
import { ClientsContent } from "./ClientsContent";

export default async function ClientsPage() {
  const clients = await getClients();
  return <ClientsContent initialClients={clients} />;
}
