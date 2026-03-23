"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Div,
  Title,
  Button,
  SimpleCell,
  Header,
  Flex,
  FormItem,
  Select,
  Spacing,
  Separator,
  Text,
  Placeholder,
  Input,
  Spinner,
} from "@vkontakte/vkui";
import {
  Icon28ShoppingCartOutline,
  Icon28AddOutline,
  Icon28DeleteOutline,
} from "@vkontakte/icons";
import { createSale } from "@/app/actions/sales";

interface AvailableProduct {
  id: string;
  name: string;
  sellingPrice: string;
  sku: string | null;
}

interface AvailableClient {
  id: string;
  fullName: string;
  phone: string | null;
}

interface CartItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

interface SalesContentProps {
  initialSales: Array<{
    id: string;
    totalAmount: string;
    discountAmount: string;
    finalAmount: string;
    paidAmount: string;
    paymentStatus: string;
    notes: string | null;
    createdAt: Date;
    items: Array<{ id: string }>;
    client: { fullName: string } | null;
    seller: { fullName: string };
  }>;
  availableProducts: AvailableProduct[];
  availableClients: AvailableClient[];
}

export function SalesContent({ initialSales, availableProducts, availableClients }: SalesContentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [itemQty, setItemQty] = useState("1");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [clientId, setClientId] = useState("");
  const [discount, setDiscount] = useState("0");
  const [paidAmount, setPaidAmount] = useState("");
  const [saleNotes, setSaleNotes] = useState("");

  const addToCart = () => {
    const product = availableProducts.find((p) => p.id === selectedProduct);
    if (!product) return;
    const qty = parseFloat(itemQty) || 1;
    const price = parseFloat(product.sellingPrice);
    setCart((prev) => [
      ...prev,
      { productId: product.id, name: product.name, quantity: qty, unitPrice: price },
    ]);
    setSelectedProduct("");
    setItemQty("1");
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const discountNum = parseFloat(discount) || 0;
  const finalTotal = cartTotal - discountNum;
  const paidNum = paidAmount === "" ? finalTotal : parseFloat(paidAmount) || 0;

  const completeSale = () => {
    if (cart.length === 0) return;
    startTransition(async () => {
      const result = await createSale({
        items: cart,
        paymentMethod: paymentMethod as "cash" | "card" | "transfer" | "other",
        clientId: clientId || undefined,
        discountAmount: discountNum > 0 ? discountNum : undefined,
        paidAmount: paidNum,
        notes: saleNotes || undefined,
      });
      if (!result.error) {
        setCart([]);
        setDiscount("0");
        setPaidAmount("");
        setSaleNotes("");
        router.refresh();
      }
    });
  };

  const productOptions = availableProducts.map((p) => ({
    label: `${p.name} — $${p.sellingPrice}`,
    value: p.id,
  }));

  const clientOptions = [
    { label: "Walk-in Customer", value: "" },
    ...availableClients.map((c) => ({
      label: `${c.fullName}${c.phone ? ` (${c.phone})` : ""}`,
      value: c.id,
    })),
  ];

  return (
    <Div>
      <Title level="2" style={{ marginBottom: 16 }}>
        New Sale
      </Title>

      <Flex gap={8} style={{ marginBottom: 12, flexWrap: "wrap" }}>
        <FormItem top="Product" style={{ flex: 2, minWidth: 150 }}>
          <Select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            options={productOptions}
            placeholder="Select product"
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
        <FormItem top="&nbsp;" style={{ flex: 0 }}>
          <Button before={<Icon28AddOutline />} size="l" onClick={addToCart} disabled={!selectedProduct}>
            Add
          </Button>
        </FormItem>
      </Flex>

      <Header size="s">Cart ({cart.length} items)</Header>

      {cart.length === 0 ? (
        <Placeholder icon={<Icon28ShoppingCartOutline width={48} height={48} />}>
          Cart is empty. Select a product above.
        </Placeholder>
      ) : (
        <>
          {cart.map((item, index) => (
            <SimpleCell
              key={index}
              after={
                <Flex align="center" gap={8}>
                  <Text weight="2">${(item.quantity * item.unitPrice).toFixed(2)}</Text>
                  <Button
                    mode="tertiary"
                    before={<Icon28DeleteOutline />}
                    onClick={() => removeFromCart(index)}
                  />
                </Flex>
              }
            >
              {item.name} x {item.quantity} @ ${item.unitPrice.toFixed(2)}
            </SimpleCell>
          ))}

          <Separator />

          <Flex direction="column" gap={4} style={{ padding: "12px 0" }}>
            <Flex align="center" justify="space-between">
              <Text>Subtotal:</Text>
              <Text weight="2">${cartTotal.toFixed(2)}</Text>
            </Flex>
            {discountNum > 0 && (
              <Flex align="center" justify="space-between">
                <Text>Discount:</Text>
                <Text weight="2" style={{ color: "var(--vkui--color_accent_red)" }}>-${discountNum.toFixed(2)}</Text>
              </Flex>
            )}
            <Flex align="center" justify="space-between">
              <Title level="3">Total:</Title>
              <Title level="3">${finalTotal.toFixed(2)}</Title>
            </Flex>
          </Flex>

          <FormItem top="Discount Amount">
            <Input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="0.00"
              step="0.01"
            />
          </FormItem>

          <FormItem top="Client">
            <Select
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              options={clientOptions}
            />
          </FormItem>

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

          <FormItem top="Amount Paid">
            <Input
              type="number"
              value={paidAmount}
              onChange={(e) => setPaidAmount(e.target.value)}
              placeholder={finalTotal.toFixed(2)}
              step="0.01"
            />
          </FormItem>

          <FormItem top="Notes">
            <Input
              value={saleNotes}
              onChange={(e) => setSaleNotes(e.target.value)}
              placeholder="Sale notes (optional)"
            />
          </FormItem>

          <Button size="l" stretched onClick={completeSale} disabled={isPending} style={{ marginTop: 8 }}>
            {isPending ? <Spinner size="s" /> : `Complete Sale — $${finalTotal.toFixed(2)}`}
          </Button>
        </>
      )}

      <Spacing size={24} />

      <Header size="s">Recent Sales</Header>
      {initialSales.length === 0 ? (
        <SimpleCell>No sales recorded yet.</SimpleCell>
      ) : (
        initialSales.map((sale) => {
          const hasDis = parseFloat(sale.discountAmount) > 0;
          return (
            <SimpleCell
              key={sale.id}
              after={
                <Flex direction="column" align="end" gap={2}>
                  <Text weight="2">${sale.finalAmount}</Text>
                  <Text style={{ fontSize: 12, color: sale.paymentStatus === "paid" ? "var(--vkui--color_accent_green)" : "var(--vkui--color_accent_orange)" }}>
                    {sale.paymentStatus === "paid" ? "Paid" : `$${sale.paidAmount} paid`}
                  </Text>
                </Flex>
              }
              subtitle={[
                `${sale.items.length} items`,
                hasDis && `disc: $${sale.discountAmount}`,
                sale.seller?.fullName,
                new Date(sale.createdAt).toLocaleString(),
              ].filter(Boolean).join(" · ")}
            >
              Sale #{sale.id.slice(0, 8)}
              {sale.client ? ` — ${sale.client.fullName}` : ""}
            </SimpleCell>
          );
        })
      )}
    </Div>
  );
}
