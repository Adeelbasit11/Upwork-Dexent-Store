import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, Flame, Zap, ArrowRight, Tag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { productService, type ProductData } from "@/services/productService";

const Deals = () => {
  const [dealProducts, setDealProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await productService.getProducts({ limit: 50 });
        const withDiscount = res.data
          .filter(p => p.originalPrice && p.originalPrice > p.price)
          .sort((a, b) => {
            const dA = ((a.originalPrice! - a.price) / a.originalPrice!) * 100;
            const dB = ((b.originalPrice! - b.price) / b.originalPrice!) * 100;
            return dB - dA;
          });
        setDealProducts(withDiscount);
      } catch {
        setDealProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
  <Layout>
    {/* Hero Banner */}
    <section className="relative py-16 md:py-24 bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,hsl(var(--brand-orange)/0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--brand-pink)/0.15),transparent_50%)]" />
      <div className="container relative text-center">
        <div className="inline-flex items-center gap-2 bg-destructive/20 text-destructive px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
          <Flame className="h-4 w-4" /> Hot Deals — Limited Time
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-4">
          Up to <span className="text-gradient-brand">60% OFF</span>
        </h1>
        <p className="text-primary-foreground/60 max-w-lg mx-auto text-lg">
          Grab premium accessories at unbeatable prices before they're gone
        </p>
      </div>
    </section>

    {/* Countdown Banner */}
    <section className="bg-gradient-brand py-4">
      <div className="container flex flex-col sm:flex-row items-center justify-center gap-3 text-primary-foreground">
        <Clock className="h-5 w-5" />
        <span className="font-heading font-bold text-lg">Flash Sale Ends In:</span>
        <div className="flex gap-2">
          {[{ v: "02", l: "Days" }, { v: "14", l: "Hrs" }, { v: "36", l: "Min" }, { v: "52", l: "Sec" }].map(t => (
            <div key={t.l} className="bg-foreground/20 rounded-lg px-3 py-1.5 text-center min-w-[52px]">
              <p className="font-heading font-bold text-xl">{t.v}</p>
              <p className="text-[10px] uppercase tracking-wider opacity-80">{t.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Deal Highlights */}
    <section className="container py-12 md:py-16">
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          { icon: Zap, title: "Flash Deals", desc: "New deals every 6 hours", color: "from-brand-cyan to-brand-blue" },
          { icon: Tag, title: "Bundle Offers", desc: "Buy 2 get 10% extra off", color: "from-brand-purple to-brand-pink" },
          { icon: Flame, title: "Clearance Sale", desc: "Up to 60% off last stock", color: "from-brand-pink to-brand-orange" },
        ].map(card => (
          <div key={card.title} className={`relative rounded-2xl p-6 bg-gradient-to-br ${card.color} text-primary-foreground overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <card.icon className="h-8 w-8 mb-3" />
            <h3 className="font-heading font-bold text-xl mb-1">{card.title}</h3>
            <p className="text-primary-foreground/80 text-sm">{card.desc}</p>
            <ArrowRight className="h-5 w-5 mt-3 group-hover:translate-x-1 transition-transform" />
          </div>
        ))}
      </div>

      {/* Deal Products */}
      <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8 text-center">
        Today's Best <span className="text-gradient-brand">Deals</span>
      </h2>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
      ) : dealProducts.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">No deals available right now. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {dealProducts.map(p => (
            <Link key={p._id} to={`/products/${p._id}`}>
              <ProductCard name={p.name} price={p.price} originalPrice={p.originalPrice} image={p.image || p.images?.[0]} rating={p.ratings} reviews={p.numReviews} badge={p.badge} />
            </Link>
          ))}
        </div>
      )}

      <div className="text-center mt-12">
        <Button asChild size="lg" className="bg-gradient-brand text-primary-foreground border-0 px-10">
          <Link to="/products">View All Products <ArrowRight className="h-4 w-4 ml-2" /></Link>
        </Button>
      </div>
    </section>
  </Layout>
  );
};

export default Deals;
