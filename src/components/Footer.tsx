import { Link } from "@tanstack/react-router";
import { Instagram, Phone } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl font-semibold">Sabareesh Cakes & Crumbs</div>
          <p className="text-sm text-muted-foreground mt-2 max-w-xs">
            Hand-crafted cakes, baked with love and the freshest ingredients — delivered to your
            doorstep.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Explore
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-rose-deep">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-rose-deep">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-rose-deep">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-rose-deep">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Connect
          </div>
          <div className="flex gap-3">
            <a
              href={`https://wa.me/${+917358892530}?text=Hello%20Foodie%20Express!%20I%20would%20like%20to%20place%20an%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:border-rose-deep transition"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:border-rose-deep transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground pb-6">
        © {new Date().getFullYear()} Sabareesh Cakes & Crumbs. Crafted with love.
      </div>
    </footer>
  );
}
