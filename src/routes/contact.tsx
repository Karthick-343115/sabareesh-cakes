import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/products";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sabareesh Cakes & Crumbs" },
      { name: "description", content: "Get in touch for orders, custom designs and bulk enquiries." },
      { property: "og:title", content: "Contact — Sabareesh Cakes & Crumbs" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-xs uppercase tracking-[0.25em] text-rose-deep">Say Hello</div>
      <h1 className="font-display text-4xl sm:text-6xl font-semibold mt-3">Let's bake together.</h1>
      <p className="mt-4 text-lg text-muted-foreground">For custom orders or quick questions, the fastest way to reach us is on WhatsApp.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <Card icon={<Phone className="w-5 h-5" />} title="WhatsApp" detail="+91 99999 99999" />
        <Card icon={<MapPin className="w-5 h-5" />} title="Visit" detail="Chennai, Tamil Nadu" />
        <Card icon={<Clock className="w-5 h-5" />} title="Hours" detail="Mon–Sun · 9am – 9pm" />
      </div>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-medium hover:opacity-90"
      >
        Chat on WhatsApp
      </a>
    </div>
  );
}

function Card({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="rounded-3xl bg-card border border-border p-6 shadow-[var(--shadow-card)]">
      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-rose-deep">{icon}</div>
      <div className="mt-4 font-display text-lg font-semibold">{title}</div>
      <div className="text-sm text-muted-foreground mt-1">{detail}</div>
    </div>
  );
}