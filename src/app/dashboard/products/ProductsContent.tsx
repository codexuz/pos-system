"use client";

import { useState } from "react";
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
} from "@vkontakte/vkui";
import { Icon28CubeBoxOutline, Icon28AddOutline } from "@vkontakte/icons";

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  costPrice: string;
  sellingPrice: string;
  sku: string;
  unit: string;
}

const defaultCategories = [
  { label: "Carpets", value: "carpets" },
  { label: "Furniture", value: "furniture" },
  { label: "Rugs", value: "rugs" },
  { label: "Accessories", value: "accessories" },
];

const defaultUnits = [
  { label: "Piece (pcs)", value: "pcs" },
  { label: "Square Meter (m²)", value: "sqm" },
  { label: "Meter (m)", value: "m" },
  { label: "Set", value: "set" },
];

export function ProductsContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "carpets",
    costPrice: "",
    sellingPrice: "",
    sku: "",
    unit: "pcs",
  });

  const handleAddProduct = () => {
    if (!formData.name || !formData.sellingPrice) return;

    const newProduct: Product = {
      id: crypto.randomUUID(),
      ...formData,
    };
    setProducts((prev) => [...prev, newProduct]);
    setFormData({
      name: "",
      description: "",
      category: "carpets",
      costPrice: "",
      sellingPrice: "",
      sku: "",
      unit: "pcs",
    });
    setModalOpen(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-product" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-product" header={<ModalPageHeader>Add Product</ModalPageHeader>}>
        <FormLayoutGroup>
          <FormItem top="Product Name">
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Persian Silk Carpet"
            />
          </FormItem>
          <FormItem top="Description">
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Product description"
            />
          </FormItem>
          <FormItem top="Category">
            <Select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              options={defaultCategories}
            />
          </FormItem>
          <FormItem top="Unit">
            <Select
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              options={defaultUnits}
            />
          </FormItem>
          <FormItem top="SKU">
            <Input
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              placeholder="e.g. CRP-001"
            />
          </FormItem>
          <FormItem top="Cost Price">
            <Input
              type="number"
              value={formData.costPrice}
              onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
              placeholder="0.00"
            />
          </FormItem>
          <FormItem top="Selling Price">
            <Input
              type="number"
              value={formData.sellingPrice}
              onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
              placeholder="0.00"
            />
          </FormItem>
          <FormItem>
            <Button size="l" stretched onClick={handleAddProduct}>
              Add Product
            </Button>
          </FormItem>
        </FormLayoutGroup>
        <Spacing size={16} />
      </ModalPage>
    </ModalRoot>
  );

  return (
    <Div>
      {modal}
      <Flex align="center" justify="space-between" style={{ marginBottom: 16 }}>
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
              caption={`${product.category} · ${product.unit} · SKU: ${product.sku || "N/A"}`}
            />
          ))}
        </CardGrid>
      )}
    </Div>
  );
}
