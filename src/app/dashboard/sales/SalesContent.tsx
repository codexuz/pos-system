"use client";

import { useState } from "react";
import {
  Div,
  Title,
  Button,
  SimpleCell,
  Header,
  Flex,
  Input,
  FormItem,
  Select,
  Spacing,
  Separator,
  Text,
  Placeholder,
} from "@vkontakte/vkui";
import {
  Icon28ShoppingCartOutline,
  Icon28AddOutline,
  Icon28DeleteOutline,
} from "@vkontakte/icons";

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  createdAt: string;
}

export function SalesContent() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [itemName, setItemName] = useState("");
  const [itemQty, setItemQty] = useState("1");
  const [itemPrice, setItemPrice] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const addToCart = () => {
    if (!itemName || !itemPrice) return;
    const qty = parseFloat(itemQty) || 1;
    const price = parseFloat(itemPrice);
    const item: CartItem = {
      id: crypto.randomUUID(),
      name: itemName,
      quantity: qty,
      unitPrice: price,
      total: qty * price,
    };
    setCart((prev) => [...prev, item]);
    setItemName("");
    setItemQty("1");
    setItemPrice("");
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  const completeSale = () => {
    if (cart.length === 0) return;
    const sale: Sale = {
      id: crypto.randomUUID(),
      items: [...cart],
      total: cartTotal,
      paymentMethod,
      createdAt: new Date().toLocaleString(),
    };
    setSales((prev) => [sale, ...prev]);
    setCart([]);
  };

  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        New Sale
      </Title>

      <Flex gap={8} style={{ marginBottom: 12, flexWrap: "wrap" }}>
        <FormItem top="Product" style={{ flex: 2, minWidth: 150 }}>
          <Input
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Product name"
          />
        </FormItem>
        <FormItem top="Qty" style={{ flex: 1, minWidth: 80 }}>
          <Input
            type="number"
            value={itemQty}
            onChange={(e) => setItemQty(e.target.value)}
            placeholder="1"
          />
        </FormItem>
        <FormItem top="Price" style={{ flex: 1, minWidth: 100 }}>
          <Input
            type="number"
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            placeholder="0.00"
          />
        </FormItem>
        <FormItem top="&nbsp;" style={{ flex: 0 }}>
          <Button before={<Icon28AddOutline />} size="l" onClick={addToCart}>
            Add
          </Button>
        </FormItem>
      </Flex>

      <Header size="s">Cart ({cart.length} items)</Header>

      {cart.length === 0 ? (
        <Placeholder icon={<Icon28ShoppingCartOutline width={48} height={48} />}>
          Cart is empty. Add items above.
        </Placeholder>
      ) : (
        <>
          {cart.map((item) => (
            <SimpleCell
              key={item.id}
              after={
                <Flex align="center" gap={8}>
                  <Text weight="2">${item.total.toFixed(2)}</Text>
                  <Button
                    mode="tertiary"
                    before={<Icon28DeleteOutline />}
                    onClick={() => removeFromCart(item.id)}
                  />
                </Flex>
              }
            >
              {item.name} × {item.quantity} @ ${item.unitPrice.toFixed(2)}
            </SimpleCell>
          ))}

          <Separator />

          <Flex align="center" justify="space-between" style={{ padding: "12px 0" }}>
            <Title level="3">Total: ${cartTotal.toFixed(2)}</Title>
          </Flex>

          <FormItem top="Payment Method">
            <Select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              options={[
                { label: "Cash", value: "cash" },
                { label: "Card", value: "card" },
                { label: "Transfer", value: "transfer" },
                { label: "Other", value: "other" },
              ]}
            />
          </FormItem>

          <Button size="l" stretched onClick={completeSale} style={{ marginTop: 8 }}>
            Complete Sale — ${cartTotal.toFixed(2)}
          </Button>
        </>
      )}

      <Spacing size={24} />

      <Header size="s">Recent Sales</Header>
      {sales.length === 0 ? (
        <SimpleCell>No sales recorded yet.</SimpleCell>
      ) : (
        sales.map((sale) => (
          <SimpleCell
            key={sale.id}
            after={<Text weight="2">${sale.total.toFixed(2)}</Text>}
            subtitle={`${sale.paymentMethod} · ${sale.items.length} items · ${sale.createdAt}`}
          >
            Sale #{sale.id.slice(0, 8)}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
