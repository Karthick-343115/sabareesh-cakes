import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart, buildWhatsappMessage } from "@/lib/cart";
import { WHATSAPP_NUMBER } from "@/data/products";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Sabareesh Cakes & Crumbs" },
      { name: "description", content: "Place your bakery order via WhatsApp." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", date: "", address: "", message: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;
    const text = buildWhatsappMessage(items, form);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    clear();
    setTimeout(() => navigate({ to: "/" }), 400);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Your cart is empty</h1>
        <p className="text-muted-foreground mt-3">Browse our menu to add a sweet treat.</p>
        <Link to="/menu" className="inline-block mt-6 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium">View Menu</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-[1fr_400px] gap-8">
      <div>
        <div className="text-xs uppercase tracking-[0.25em] text-rose-deep">Almost there</div>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2">Checkout</h1>
        <p className="text-muted-foreground mt-2 text-sm">Fill in your details — we'll confirm via WhatsApp.</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <Field label="Full Name" required value={form.name} onChange={set("name")} />
          <Field label="Phone Number" type="tel" required value={form.phone} onChange={set("phone")} />
          <Field label="Delivery Date & Time" type="datetime-local" required value={form.date} onChange={set("date")} />
          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Address</label>
            <textarea
              required
              rows={3}
              value={form.address}
              onChange={set("address")}
              className="mt-2 w-full rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Additional Message</label>
            <textarea
              rows={2}
              value={form.message}
              onChange={set("message")}
              className="mt-2 w-full rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button type="submit" className="w-full rounded-full bg-[#25D366] text-white py-4 text-sm font-medium hover:opacity-90">
            Place Order via WhatsApp
          </button>
        </form>
      </div>
      <aside className="rounded-3xl bg-card border border-border p-5 shadow-[var(--shadow-card)] h-fit lg:sticky lg:top-24">
        <h3 className="font-display text-xl font-semibold">Order Summary</h3>
        <div className="mt-4 space-y-3">
          {items.map((i) => (
            <div key={i.id} className="flex gap-3 text-sm">
              <img src={i.image} className="w-14 h-14 rounded-xl object-cover" alt={i.name} />
              <div className="flex-1">
                <div className="font-medium">{i.name} × {i.quantity}</div>
                <div className="text-xs text-muted-foreground">{[i.size, i.flavour].filter(Boolean).join(" · ")}</div>
              </div>
              <div className="font-medium">₹{i.unitPrice * i.quantity}</div>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-4 pt-4 flex justify-between font-semibold">
          <span>Total</span><span>₹{total}</span>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
      <input
        {...p}
        className="mt-2 w-full rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}