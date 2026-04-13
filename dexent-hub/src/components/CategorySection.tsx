import { Link } from "react-router-dom";
import { Smartphone, Laptop, Headphones, Cable, Monitor, ShieldCheck } from "lucide-react";

const categories = [
  { icon: Smartphone, name: "Phone Cases", slug: "phone-cases", count: 120 },
  { icon: Headphones, name: "Earbuds & Audio", slug: "earphones", count: 85 },
  { icon: Cable, name: "Chargers & Cables", slug: "chargers", count: 200 },
  { icon: Laptop, name: "Laptop Accessories", slug: "laptop-bags", count: 95 },
  { icon: Monitor, name: "Screen Protectors", slug: "screen-protectors", count: 150 },
  { icon: ShieldCheck, name: "Power Banks", slug: "power-banks", count: 60 },
];

const CategorySection = () => {
  return (
    <section id="categories" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold">
            Shop by <span className="text-gradient-brand">Category</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            Browse our wide range of accessories organized for easy shopping
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(({ icon: Icon, name, slug, count }, i) => (
            <Link
              key={name}
              to={`/products`}
              className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-border hover:border-primary/30 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="h-14 w-14 rounded-xl bg-gradient-brand flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-center">{name}</span>
              <span className="text-xs text-muted-foreground">{count} items</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
