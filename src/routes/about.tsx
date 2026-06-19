import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sabareesh Cakes & Crumbs" },
      { name: "description", content: "Family-run premium bakery, baking with love since day one." },
      { property: "og:title", content: "About — Sabareesh Cakes & Crumbs" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-xs uppercase tracking-[0.25em] text-rose-deep">Our Story</div>
      <h1 className="font-display text-4xl sm:text-6xl font-semibold mt-3">Baked with love,<br />served with a smile.</h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        At Sabareesh Cakes & Crumbs, every cake is a celebration. We blend the freshest ingredients with old-school
        techniques and modern artistry to craft desserts that look as beautiful as they taste.
      </p>
      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        {[
          { t: "Premium Ingredients", d: "Belgian chocolate, real cream, seasonal fruit." },
          { t: "Hand-crafted Daily", d: "Each cake is made fresh, never frozen." },
          { t: "Doorstep Delivery", d: "Carefully boxed and delivered on time." },
        ].map((x) => (
          <div key={x.t} className="rounded-3xl bg-card border border-border p-6 shadow-[var(--shadow-card)]">
            <div className="font-display text-lg font-semibold">{x.t}</div>
            <p className="text-sm text-muted-foreground mt-2">{x.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}