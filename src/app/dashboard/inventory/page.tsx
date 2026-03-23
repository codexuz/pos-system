import { getInventory, getBranches, getProductsForInventory } from "@/app/actions/inventory";
import { InventoryContent } from "./InventoryContent";

export default async function InventoryPage() {
  const [inventoryData, branches, products] = await Promise.all([
    getInventory(),
    getBranches(),
    getProductsForInventory(),
  ]);

  return (
    <InventoryContent
      initialInventory={inventoryData}
      branches={branches}
      products={products}
    />
  );
}
