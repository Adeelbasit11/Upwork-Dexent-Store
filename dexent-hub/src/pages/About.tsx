import { Link } from "react-router-dom";
import { Shield, Truck, Award, Users, Target, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import logo from "@/assets/dexent-logo.png";

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Products" },
  { value: "99%", label: "Satisfaction Rate" },
  { value: "24/7", label: "Support" },
];

const values = [
  { icon: Shield, title: "Quality Guaranteed", desc: "Every product is tested and verified for durability and performance before it reaches you." },
  { icon: Truck, title: "Fast Delivery", desc: "We ship across Pakistan with reliable courier partners. Free delivery on orders above PKR 5,000." },
  { icon: Award, title: "Best Prices", desc: "We source directly from authorized distributors to bring you the most competitive prices." },
  { icon: Heart, title: "Customer First", desc: "7-day easy returns, responsive support, and a shopping experience built around you." },
];

const team = [
  { name: "Ali Hassan", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" },
  { name: "Sara Malik", role: "Head of Operations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face" },
  { name: "Usman Raza", role: "Product Manager", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-20 md:py-32 bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(var(--brand-blue)/0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,hsl(var(--brand-purple)/0.15),transparent_50%)]" />
      <div className="container relative max-w-3xl text-center">
        <img src={logo} alt="Dexent" className="h-16 mx-auto mb-6 brightness-0 invert" />
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
          Accessories That <span className="text-gradient-brand">Elevate</span> Your Tech
        </h1>
        <p className="text-primary-foreground/60 text-lg leading-relaxed">
          Born in Pakistan, Dexent Store is on a mission to make premium-quality mobile & laptop accessories accessible to everyone — at honest prices with exceptional service.
        </p>
      </div>
    </section>

    {/* Stats */}
    <section className="border-b border-border">
      <div className="container grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`py-10 text-center ${i < 3 ? "border-r border-border" : ""}`}>
            <p className="text-3xl md:text-4xl font-heading font-bold text-gradient-brand">{s.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Story */}
    <section className="container py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Story</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-6">
            From a Simple Idea to Pakistan's Trusted Accessories Store
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>Dexent Store started in 2022 when our founder, frustrated by the lack of reliable accessory options online in Pakistan, decided to build something better.</p>
            <p>We began with just 20 products and a commitment to quality. Today, we serve thousands of customers across Pakistan with over 500 carefully curated products from top global brands.</p>
            <p>Every product in our catalog is hand-picked, tested, and backed by our satisfaction guarantee. We don't just sell accessories — we help you get the most out of your devices.</p>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=450&fit=crop" alt="Dexent Store team" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-gradient-brand rounded-xl p-5 text-primary-foreground shadow-brand">
            <p className="text-2xl font-heading font-bold">3+ Years</p>
            <p className="text-sm opacity-80">of trusted service</p>
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="bg-muted/30 py-16 md:py-24 border-t border-border">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold">Why Choose <span className="text-gradient-brand">Dexent</span></h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">We're built on values that put you first</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={v.title} className="bg-card rounded-2xl border border-border p-6 text-center hover:shadow-card-hover transition-shadow animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="h-14 w-14 rounded-xl bg-gradient-brand flex items-center justify-center text-primary-foreground mx-auto mb-4">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading font-bold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="container py-16 md:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Meet Our <span className="text-gradient-brand">Team</span></h2>
        <p className="text-muted-foreground mt-3">The people behind Dexent Store</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
        {team.map(m => (
          <div key={m.name} className="text-center group">
            <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-border group-hover:border-primary transition-colors">
              <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-heading font-bold">{m.name}</h3>
            <p className="text-sm text-muted-foreground">{m.role}</p>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-gradient-hero py-16">
      <div className="container text-center">
        <h2 className="text-3xl font-heading font-bold text-primary-foreground mb-4">Ready to Upgrade Your Tech?</h2>
        <p className="text-primary-foreground/60 mb-8 max-w-md mx-auto">Browse our collection of premium accessories and find the perfect match for your devices.</p>
        <Button asChild size="lg" className="bg-gradient-brand text-primary-foreground border-0 px-10 shadow-brand">
          <Link to="/products">Shop Now <ArrowRight className="h-4 w-4 ml-2" /></Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default About;
