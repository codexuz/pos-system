import { getProducts, getCategories, getUnits } from "@/app/actions/products";
import { ProductsContent } from "./ProductsContent";

export default async function ProductsPage() {
  const [products, categories, units] = await Promise.all([
    getProducts(),
    getCategories(),
    getUnits(),
  ]);

  return (
    <ProductsContent
      initialProducts={products}
      categories={categories}
      units={units}
    />
  );
}
