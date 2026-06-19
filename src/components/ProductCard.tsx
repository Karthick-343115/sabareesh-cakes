import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";
import { CustomizeDialog } from "./CustomizeDialog";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const { add } = useCart();

  const onClick = () => {
    if (product.customizable) {
      setOpen(true);
    } else {
      add({
        productId: product.id,
        name: product.name,
        image: product.image,
        category: product.category,
        unitPrice: product.basePrice,
        quantity: 1,
        addons: [],
      });
    }
  };

  return (
    <>
      <article className="group rounded-3xl overflow-hidden bg-card border border-border/60 shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-300">
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.tags?.map((t) => (
              <span key={t} className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full font-medium ${
                t === "Bestseller" ? "bg-rose-deep text-white" : "bg-background/90 text-foreground"
              }`}>{t}</span>
            ))}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <h3 className="font-display text-lg font-semibold leading-tight">{product.name}</h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Starts at</div>
              <div className="font-semibold text-foreground">₹{product.basePrice}</div>
            </div>
            <button
              onClick={onClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-background px-3.5 py-2 text-xs font-medium hover:opacity-90 transition"
            >
              {product.customizable ? <Sparkles className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {product.customizable ? "Customize" : "Add"}
            </button>
          </div>
        </div>
      </article>
      {product.customizable && <CustomizeDialog product={product} open={open} onClose={() => setOpen(false)} />}
    </>
  );
}