"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Div,
  Title,
  Button,
  CardGrid,
  ContentCard,
  Search,
  Flex,
  ModalRoot,
  ModalPage,
  ModalPageHeader,
  FormItem,
  Input,
  FormLayoutGroup,
  Select,
  Textarea,
  Spacing,
  Placeholder,
  Spinner,
} from "@vkontakte/vkui";
import { Icon28CubeBoxOutline, Icon28AddOutline, Icon28DeleteOutline } from "@vkontakte/icons";
import { createProduct, deleteProduct } from "@/app/actions/products";

interface Product {
  id: string;
  name: string;
  description: string | null;
  sku: string | null;
  barcode: string | null;
  costPrice: string;
  sellingPrice: string;
  categoryId: string | null;
  unitId: string | null;
}

interface Category {
  id: string;
  name: string;
}

interface Unit {
  id: string;
  name: string;
  shortName: string;
}

interface ProductsContentProps {
  initialProducts: Product[];
  categories: Category[];
  units: Unit[];
}

export function ProductsContent({ initialProducts, categories, units }: ProductsContentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredProducts = initialProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const categoryOptions = categories.map((c) => ({ label: c.name, value: c.id }));
  const unitOptions = units.map((u) => ({ label: `${u.name} (${u.shortName})`, value: u.id }));

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await createProduct(formData);
      if (!result.error) {
        setModalOpen(false);
        router.refresh();
      }
    });
  };

  const handleDelete = (id: string) => {
    startTransition(async () => {
      await deleteProduct(id);
      router.refresh();
    });
  };

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-product" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-product" header={<ModalPageHeader>Add Product</ModalPageHeader>}>
        <form action={handleSubmit}>
          <FormLayoutGroup>
            <FormItem top="Product Name">
              <Input name="name" placeholder="e.g. Persian Silk Carpet" required />
            </FormItem>
            <FormItem top="Description">
              <Textarea name="description" placeholder="Product description" />
            </FormItem>
            {categoryOptions.length > 0 && (
              <FormItem top="Category">
                <Select name="categoryId" options={categoryOptions} placeholder="Select category" />
              </FormItem>
            )}
            {unitOptions.length > 0 && (
              <FormItem top="Unit">
                <Select name="unitId" options={unitOptions} placeholder="Select unit" />
              </FormItem>
            )}
            <FormItem top="SKU">
              <Input name="sku" placeholder="e.g. CRP-001" />
            </FormItem>
            <FormItem top="Barcode">
              <Input name="barcode" placeholder="e.g. 4901234567890" />
            </FormItem>
            <FormItem top="Cost Price">
              <Input type="number" name="costPrice" placeholder="0.00" step="0.01" />
            </FormItem>
            <FormItem top="Selling Price">
              <Input type="number" name="sellingPrice" placeholder="0.00" step="0.01" required />
            </FormItem>
            <FormItem>
              <Button size="l" stretched type="submit" disabled={isPending}>
                {isPending ? <Spinner size="s" /> : "Add Product"}
              </Button>
            </FormItem>
          </FormLayoutGroup>
        </form>
        <Spacing size={16} />
      </ModalPage>
    </ModalRoot>
  );

  return (
    <Div>
      {modal}
      <Flex align="center" justify="space-between" style={{ marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <Title level="2">Products</Title>
        <Button
          before={<Icon28AddOutline />}
          size="m"
          onClick={() => setModalOpen(true)}
        >
          Add Product
        </Button>
      </Flex>

      <Search value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />

      {filteredProducts.length === 0 ? (
        <Placeholder icon={<Icon28CubeBoxOutline width={56} height={56} />} title="No products yet">
          Add your first carpet or furniture product to get started.
        </Placeholder>
      ) : (
        <CardGrid size="m" style={{ marginTop: 16 }}>
          {filteredProducts.map((product) => (
            <ContentCard
              key={product.id}
              title={product.name}
              description={`$${product.sellingPrice}`}
              caption={[product.sku && `SKU: ${product.sku}`, product.barcode && `Barcode: ${product.barcode}`].filter(Boolean).join(" · ") || "No SKU"}
            />
          ))}
        </CardGrid>
      )}
    </Div>
  );
}
