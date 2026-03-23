import { getSales, getSaleableProducts } from "@/app/actions/sales";
import { getClients } from "@/app/actions/clients";
import { SalesContent } from "./SalesContent";

export default async function SalesPage() {
  const [salesData, productsData, clientsData] = await Promise.all([
    getSales(),
    getSaleableProducts(),
    getClients(),
  ]);

  return (
    <SalesContent
      initialSales={salesData}
      availableProducts={productsData}
      availableClients={clientsData}
    />
  );
}
