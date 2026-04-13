import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-accessories.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
      <div className="container relative z-10 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div className="space-y-6 animate-fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-gradient-brand text-primary-foreground">
              🔥 New Collection 2026
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight">
              Premium <span className="text-gradient-brand">Accessories</span> for Your Devices
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-lg leading-relaxed">
              Discover top-quality mobile & laptop accessories at unbeatable prices. Fast delivery across Pakistan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-brand text-primary-foreground border-0 shadow-brand hover:opacity-90 transition-opacity">
                <Link to="/products">Shop Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/deals">View Deals</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-4">
              {[
                { icon: Truck, text: "Free Delivery" },
                { icon: Shield, text: "Secure Payment" },
                { icon: CreditCard, text: "COD Available" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-primary-foreground/60">
                  <Icon className="h-4 w-4" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={heroImg} alt="Premium mobile and laptop accessories" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 md:bottom-6 md:-left-6 bg-card text-card-foreground rounded-xl p-4 shadow-card-hover animate-scale-in" style={{ animationDelay: "0.6s" }}>
              <p className="text-xs text-muted-foreground">Starting from</p>
              <p className="text-2xl font-heading font-bold text-gradient-brand">PKR 500</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};

export default HeroSection;
