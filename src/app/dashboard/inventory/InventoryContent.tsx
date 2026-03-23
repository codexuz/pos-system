"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Div,
  Title,
  Button,
  SimpleCell,
  Search,
  Flex,
  FormItem,
  Input,
  Select,
  FormLayoutGroup,
  ModalRoot,
  ModalPage,
  ModalPageHeader,
  Spacing,
  Placeholder,
  Badge,
  Spinner,
} from "@vkontakte/vkui";
import { Icon28StorefrontOutline, Icon28AddOutline } from "@vkontakte/icons";
import { updateInventoryQuantity } from "@/app/actions/inventory";

interface InventoryItem {
  id: string;
  quantity: string;
  minQuantity: string | null;
  product: { id: string; name: string };
  branch: { id: string; name: string };
}

interface Branch {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
}

interface InventoryContentProps {
  initialInventory: InventoryItem[];
  branches: Branch[];
  products: Product[];
}

export function InventoryContent({ initialInventory, branches, products }: InventoryContentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    productId: "",
    branchId: branches[0]?.id || "",
    quantity: "",
    minQuantity: "",
  });

  const filtered = initialInventory.filter((i) =>
    i.product.name.toLowerCase().includes(search.toLowerCase())
  );

  const productOptions = products.map((p) => ({ label: p.name, value: p.id }));
  const branchOptions = branches.map((b) => ({ label: b.name, value: b.id }));

  const handleSave = () => {
    if (!form.productId || !form.branchId || !form.quantity) return;
    startTransition(async () => {
      await updateInventoryQuantity(
        form.productId,
        form.branchId,
        parseFloat(form.quantity),
        form.minQuantity ? parseFloat(form.minQuantity) : undefined
      );
      setForm({ productId: "", branchId: branches[0]?.id || "", quantity: "", minQuantity: "" });
      setModalOpen(false);
      router.refresh();
    });
  };

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-inv" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-inv" header={<ModalPageHeader>Update Inventory</ModalPageHeader>}>
        <FormLayoutGroup>
          <FormItem top="Product">
            <Select
              value={form.productId}
              onChange={(e) => setForm({ ...form, productId: e.target.value })}
              options={productOptions}
              placeholder="Select product"
            />
          </FormItem>
          {branchOptions.length > 0 && (
            <FormItem top="Branch">
              <Select
                value={form.branchId}
                onChange={(e) => setForm({ ...form, branchId: e.target.value })}
                options={branchOptions}
              />
            </FormItem>
          )}
          <FormItem top="Quantity">
            <Input
              type="number"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              placeholder="0"
            />
          </FormItem>
          <FormItem top="Minimum Quantity (alert)">
            <Input
              type="number"
              value={form.minQuantity}
              onChange={(e) => setForm({ ...form, minQuantity: e.target.value })}
              placeholder="0"
            />
          </FormItem>
          <FormItem>
            <Button size="l" stretched onClick={handleSave} disabled={isPending}>
              {isPending ? <Spinner size="s" /> : "Save"}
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
      <Flex align="center" justify="space-between" style={{ marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <Title level="2">Inventory</Title>
        <Button before={<Icon28AddOutline />} size="m" onClick={() => setModalOpen(true)}>
          Update Stock
        </Button>
      </Flex>

      <Search value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search inventory..." />

      {filtered.length === 0 ? (
        <Placeholder icon={<Icon28StorefrontOutline width={56} height={56} />} title="No inventory">
          Track stock levels for your products and branches.
        </Placeholder>
      ) : (
        filtered.map((item) => {
          const qty = parseFloat(item.quantity);
          const minQty = parseFloat(item.minQuantity || "0");
          return (
            <SimpleCell
              key={item.id}
              after={
                <Flex align="center" gap={8}>
                  <span>{item.quantity}</span>
                  {qty <= minQty && <Badge mode="prominent" />}
                </Flex>
              }
              subtitle={`Branch: ${item.branch.name} · Min: ${item.minQuantity || "0"}`}
            >
              {item.product.name}
            </SimpleCell>
          );
        })
      )}
    </Div>
  );
}
