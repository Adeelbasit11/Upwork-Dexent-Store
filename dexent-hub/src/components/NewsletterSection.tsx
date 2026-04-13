import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

const NewsletterSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
            <Mail className="h-6 w-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold">
            Stay in the <span className="text-gradient-brand">Loop</span>
          </h2>
          <p className="text-muted-foreground">
            Subscribe to get exclusive deals, new arrivals, and insider-only discounts delivered to your inbox.
          </p>
          <form className="flex gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1"
            />
            <Button className="bg-gradient-brand text-primary-foreground border-0 shrink-0">
              Subscribe
            </Button>
          </form>
          <p className="text-xs text-muted-foreground">No spam, unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
