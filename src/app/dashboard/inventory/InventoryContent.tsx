"use client";

import { useState } from "react";
import {
  Div,
  Title,
  Button,
  SimpleCell,
  Search,
  Flex,
  FormItem,
  Input,
  FormLayoutGroup,
  ModalRoot,
  ModalPage,
  ModalPageHeader,
  Spacing,
  Placeholder,
  Badge,
} from "@vkontakte/vkui";
import { Icon28StorefrontOutline, Icon28AddOutline } from "@vkontakte/icons";

interface InventoryItem {
  id: string;
  productName: string;
  branch: string;
  quantity: number;
  minQuantity: number;
  unit: string;
}

export function InventoryContent() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    productName: "",
    branch: "Main",
    quantity: "",
    minQuantity: "",
    unit: "pcs",
  });

  const handleAdd = () => {
    if (!form.productName || !form.quantity) return;
    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        productName: form.productName,
        branch: form.branch,
        quantity: parseFloat(form.quantity),
        minQuantity: parseFloat(form.minQuantity) || 0,
        unit: form.unit,
      },
    ]);
    setForm({ productName: "", branch: "Main", quantity: "", minQuantity: "", unit: "pcs" });
    setModalOpen(false);
  };

  const filtered = items.filter((i) =>
    i.productName.toLowerCase().includes(search.toLowerCase())
  );

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-inv" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-inv" header={<ModalPageHeader>Update Inventory</ModalPageHeader>}>
        <FormLayoutGroup>
          <FormItem top="Product Name">
            <Input
              value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })}
              placeholder="Product name"
            />
          </FormItem>
          <FormItem top="Branch">
            <Input
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              placeholder="Branch name"
            />
          </FormItem>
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
          <FormItem top="Unit">
            <Input
              value={form.unit}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
              placeholder="pcs"
            />
          </FormItem>
          <FormItem>
            <Button size="l" stretched onClick={handleAdd}>
              Save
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
        filtered.map((item) => (
          <SimpleCell
            key={item.id}
            after={
              <Flex align="center" gap={8}>
                <span>
                  {item.quantity} {item.unit}
                </span>
                {item.quantity <= item.minQuantity && (
                  <Badge mode="prominent" />
                )}
              </Flex>
            }
            subtitle={`Branch: ${item.branch} · Min: ${item.minQuantity} ${item.unit}`}
          >
            {item.productName}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
