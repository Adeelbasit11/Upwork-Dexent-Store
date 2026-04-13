import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const PromoBar = () => {
  return (
    <section id="deals" className="relative overflow-hidden">
      <div className="bg-gradient-brand py-16 md:py-20">
        <div className="container text-center text-primary-foreground relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-widest">Limited Time Offer</span>
            <Zap className="h-5 w-5" />
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Up to 50% Off on All Accessories
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Don't miss our biggest sale of the season. Premium accessories at unbeatable prices.
          </p>
          <Button size="lg" variant="secondary" className="font-semibold">
            Shop the Sale
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PromoBar;
