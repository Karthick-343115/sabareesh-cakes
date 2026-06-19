import { useMemo, useState } from "react";
import { X } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";

export function CustomizeDialog({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes?.[0]?.name ?? "");
  const [flavour, setFlavour] = useState(product.flavours?.[0] ?? "");
  const [addons, setAddons] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const sizePrice = product.sizes?.find((s) => s.name === size)?.price ?? 0;
  const addonPrice = useMemo(
    () => addons.reduce((s, n) => s + (product.addons?.find((a) => a.name === n)?.price ?? 0), 0),
    [addons, product.addons]
  );
  const unitPrice = product.basePrice + sizePrice + addonPrice;

  if (!open) return null;

  const toggleAddon = (n: string) =>
    setAddons((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]));

  const submit = () => {
    add({
      productId: product.id,
      name: product.name,
      image: product.image,
      category: product.category,
      unitPrice,
      quantity: 1,
      size,
      flavour,
      addons,
      message: message || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm p-0 sm:p-6" onClick={onClose}>
      <div
        className="relative w-full sm:max-w-lg bg-background rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-background/90 flex items-center justify-center">
          <X className="w-4 h-4" />
        </button>
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div>
            <h3 className="font-display text-2xl font-semibold">{product.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
          </div>

          {product.sizes && (
            <Section title="Size">
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((s) => (
                  <Chip key={s.name} active={size === s.name} onClick={() => setSize(s.name)}>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-[11px] opacity-70">{s.price === 0 ? "Base" : `+₹${s.price}`}</div>
                  </Chip>
                ))}
              </div>
            </Section>
          )}

          {product.flavours && (
            <Section title="Flavour">
              <div className="flex flex-wrap gap-2">
                {product.flavours.map((f) => (
                  <Chip key={f} active={flavour === f} onClick={() => setFlavour(f)}>{f}</Chip>
                ))}
              </div>
            </Section>
          )}

          {product.addons && (
            <Section title="Add-ons">
              <div className="grid grid-cols-2 gap-2">
                {product.addons.map((a) => (
                  <Chip key={a.name} active={addons.includes(a.name)} onClick={() => toggleAddon(a.name)}>
                    <div className="font-medium">{a.name}</div>
                    <div className="text-[11px] opacity-70">+₹{a.price}</div>
                  </Chip>
                ))}
              </div>
            </Section>
          )}

          <Section title="Message on cake (optional)">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Happy Birthday Aanya"
              className="w-full rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </Section>
        </div>
        <div className="border-t border-border p-4 flex items-center gap-3 bg-background">
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Total</div>
            <div className="text-xl font-semibold">₹{unitPrice}</div>
          </div>
          <button
            onClick={submit}
            className="rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">{title}</div>
      {children}
    </div>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border px-3 py-2.5 text-sm text-left transition ${
        active
          ? "bg-foreground text-background border-foreground"
          : "bg-secondary/40 border-border hover:border-foreground/40"
      }`}
    >
      {children}
    </button>
  );
}