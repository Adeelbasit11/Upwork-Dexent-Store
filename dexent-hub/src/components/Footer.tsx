import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/dexent-logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="Dexent Store" className="h-12 w-auto brightness-0 invert" />
            <p className="text-sm text-background/60 leading-relaxed">
              Your trusted destination for premium mobile & laptop accessories in Pakistan. Quality products, fast delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Shop All", to: "/products" },
                { label: "New Arrivals", to: "/products" },
                { label: "Best Sellers", to: "/products" },
                { label: "Deals & Offers", to: "/deals" },
                { label: "About Us", to: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-background/60 hover:text-background transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Categories</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Phone Cases", to: "/categories" },
                { label: "Chargers & Cables", to: "/categories" },
                { label: "Earbuds & Audio", to: "/categories" },
                { label: "Laptop Stands", to: "/categories" },
                { label: "Screen Protectors", to: "/categories" },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-background/60 hover:text-background transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/60">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Lahore, Pakistan
              </li>
              <li className="flex items-center gap-3 text-sm text-background/60">
                <Phone className="h-4 w-4 shrink-0" /> +92 300 1234567
              </li>
              <li className="flex items-center gap-3 text-sm text-background/60">
                <Mail className="h-4 w-4 shrink-0" /> support@dexentstore.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">© 2026 Dexent Store. All rights reserved.</p>
          <div className="flex gap-6">
            {[
              { label: "Privacy Policy", to: "/about" },
              { label: "Terms of Service", to: "/about" },
              { label: "FAQ", to: "/contact" },
            ].map((link) => (
              <Link key={link.label} to={link.to} className="text-xs text-background/40 hover:text-background/70 transition-colors">{link.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
