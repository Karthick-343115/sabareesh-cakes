import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import heroCake from "@/assets/hero-cake.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabareesh Cakes & Crumbs — Premium Cakes, Made with Love" },
      {
        name: "description",
        content:
          "Order premium hand-crafted birthday, anniversary, wedding and custom cakes. Delivered fresh.",
      },
      { property: "og:title", content: "Sabareesh Cakes & Crumbs" },
      { property: "og:description", content: "Premium hand-crafted cakes, delivered fresh." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products
    .filter((p) => p.tags?.includes("Bestseller"))
    .concat(products.slice(0, 6))
    .slice(0, 8);

  return (
    <div>
      {/* Offer banner */}
      <div className="bg-foreground text-background text-center text-xs sm:text-sm py-2 px-4">
        ✨ Complimentary in-store pickup on orders above ₹999 · Order today, pick up fresh tomorrow
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-accent/40 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-20 sm:pb-32 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-background/80 backdrop-blur border border-border px-3 py-1 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-rose-deep" />
              Hand-crafted · Fresh daily
            </div>
            <h1 className="font-display text-5xl sm:text-7xl font-semibold leading-[1.05] mt-5">
              Cakes that make
              <br />
              <span className="italic text-rose-deep">moments</span> sweeter.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-md">
              Premium birthday, anniversary, wedding and custom cakes. Designed by hand, baked with
              love.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-4 text-sm font-medium hover:opacity-90 shadow-[var(--shadow-soft)]"
              >
                Order Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/menu"
                search={{ category: "custom" }}
                className="inline-flex items-center gap-2 rounded-full bg-background/80 backdrop-blur border border-border px-7 py-4 text-sm font-medium hover:border-foreground/40"
              >
                Custom cakes
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-[var(--gradient-pink)] border-2 border-background"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-rose-deep">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <div className="text-xs text-muted-foreground">Loved by 2,500+ happy customers</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-[2.5rem] bg-[var(--gradient-pink)] rotate-3 blur-2xl opacity-60" />
            <img
              src={heroCake}
              alt="Premium pink layered cake"
              width={1600}
              height={1600}
              className="relative rounded-[2.5rem] shadow-2xl object-cover aspect-square w-full"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-rose-deep">Browse by</div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-2">Our Categories</h2>
          </div>
          <Link
            to="/menu"
            className="hidden sm:inline-flex items-center gap-1 text-sm hover:text-rose-deep"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((c, idx) => (
            <Link
              key={c.id}
              to="/menu"
              search={{ category: c.id }}
              className={`group relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)] border border-border/50 ${idx === 0 ? "lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto" : "aspect-[4/5]"}`}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-background">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold">{c.name}</h3>
                <p className="text-sm opacity-80 mt-1">{c.description}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs uppercase tracking-wider">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-rose-deep">
              Crowd favourites
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-2">Featured Bakes</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div
          className="rounded-[2rem] sm:rounded-[3rem] p-10 sm:p-16 text-center relative overflow-hidden"
          style={{ background: "var(--gradient-pink)" }}
        >
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground">
            Have something special in mind?
          </h2>
          <p className="mt-3 text-foreground/80 max-w-md mx-auto">
            Tell us your vision — we'll design a one-of-a-kind cake just for you.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-4 text-sm font-medium hover:opacity-90"
          >
            Talk to us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
