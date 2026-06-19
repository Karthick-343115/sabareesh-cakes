import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { Search } from "lucide-react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const schema = z.object({
  category: fallback(z.string(), "all").default("all"),
});

export const Route = createFileRoute("/menu")({
  validateSearch: zodValidator(schema),
  head: () => ({
    meta: [
      { title: "Menu — Sabareesh Cakes & Crumbs" },
      { name: "description", content: "Browse our full menu of premium cakes, pastries and snacks." },
      { property: "og:title", content: "Menu — Sabareesh Cakes & Crumbs" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { category } = useSearch({ from: "/menu" });
  const [active, setActive] = useState<string>(category);
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    return products.filter((p) => {
      const inCat = active === "all" || p.category === active;
      const inQ = !q || p.name.toLowerCase().includes(q.toLowerCase());
      return inCat && inQ;
    });
  }, [active, q]);

  const activeName = active === "all" ? "All Cakes & Treats" : categories.find((c) => c.id === active)?.name;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-rose-deep">Our Menu</div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-2">{activeName}</h1>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search cakes…"
            className="w-full rounded-full bg-secondary/60 border border-border pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        <Tab active={active === "all"} onClick={() => setActive("all")}>All</Tab>
        {categories.map((c) => (
          <Tab key={c.id} active={active === c.id} onClick={() => setActive(c.id)}>{c.name}</Tab>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">No matching items found.</div>
      ) : (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

function Tab({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap rounded-full px-4 py-2 text-sm border transition ${
        active ? "bg-foreground text-background border-foreground" : "bg-background border-border hover:border-foreground/40"
      }`}
    >
      {children}
    </button>
  );
}