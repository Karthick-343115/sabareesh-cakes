import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Product } from "@/data/products";

export type CartItem = {
  id: string;
  productId: string;
  name: string;
  image: string;
  category: string;
  unitPrice: number;
  quantity: number;
  size?: string;
  flavour?: string;
  addons: string[];
  message?: string;
};

type CartCtx = {
  items: CartItem[];
  add: (item: Omit<CartItem, "id">) => void;
  remove: (id: string) => void;
  setQty: (id: string, q: number) => void;
  clear: () => void;
  total: number;
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("scc_cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem("scc_cart", JSON.stringify(items));
  }, [items]);

  const add: CartCtx["add"] = (item) => {
    setItems((p) => [...p, { ...item, id: crypto.randomUUID() }]);
    setOpen(true);
  };
  const remove = (id: string) => setItems((p) => p.filter((i) => i.id !== id));
  const setQty = (id: string, q: number) =>
    setItems((p) => p.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, q) } : i)));
  const clear = () => setItems([]);

  const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <Ctx.Provider value={{ items, add, remove, setQty, clear, total, count, open, setOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}

export function buildWhatsappMessage(
  items: CartItem[],
  customer: { name: string; phone: string; date: string; address: string; message?: string }
) {
  const lines: string[] = [];
  lines.push("*New Order — Sabareesh Cakes & Crumbs*", "");
  lines.push("*Customer Details*");
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push("", "*Order Details*");
  let total = 0;
  items.forEach((i, idx) => {
    const sub = i.unitPrice * i.quantity;
    total += sub;
    lines.push(`\n${idx + 1}. ${i.name}`);
    lines.push(`Category: ${i.category}`);
    if (i.size) lines.push(`Size: ${i.size}`);
    if (i.flavour) lines.push(`Flavour: ${i.flavour}`);
    if (i.addons.length) lines.push(`Add-ons: ${i.addons.join(", ")}`);
    if (i.message) lines.push(`Message on cake: ${i.message}`);
    lines.push(`Quantity: ${i.quantity}`);
    lines.push(`Price: ₹${sub}`);
  });
  lines.push("", `*Total Amount: ₹${total}*`);
  lines.push("", "*Delivery Details*");
  lines.push(`Date & Time: ${customer.date}`);
  lines.push(`Address: ${customer.address}`);
  if (customer.message) lines.push(`Note: ${customer.message}`);
  return lines.join("\n");
}