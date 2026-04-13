import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, HelpCircle, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { toast } from "sonner";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+92 300 1234567", sub: "Mon–Sat, 10am–8pm PKT" },
  { icon: Mail, label: "Email", value: "support@dexentstore.com", sub: "We reply within 24 hours" },
  { icon: MapPin, label: "Address", value: "Lahore, Punjab, Pakistan", sub: "Main office" },
  { icon: Clock, label: "Working Hours", value: "Mon – Sat: 10AM – 8PM", sub: "Sunday closed" },
];

const faqs = [
  { q: "What are the delivery charges?", a: "Free delivery on orders above PKR 5,000. For orders below, a flat rate of PKR 250 applies." },
  { q: "How long does delivery take?", a: "Standard delivery takes 3–5 business days across Pakistan. Express delivery is available in major cities." },
  { q: "What is your return policy?", a: "We offer a 7-day easy return policy on all products. Items must be in original packaging and unused condition." },
  { q: "Do you accept Cash on Delivery?", a: "Yes! We accept COD across all major cities in Pakistan. Online payment via Stripe is also available." },
];

const Contact = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--brand-cyan)/0.15),transparent_60%)]" />
        <div className="container relative text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Get in <span className="text-gradient-brand">Touch</span>
          </h1>
          <p className="text-primary-foreground/60 max-w-lg mx-auto text-lg">
            Have a question, suggestion, or need help? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="container -mt-8 relative z-10 mb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map(c => (
            <div key={c.label} className="bg-card rounded-xl border border-border p-5 text-center shadow-card hover:shadow-card-hover transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-gradient-brand flex items-center justify-center text-primary-foreground mx-auto mb-3">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading font-semibold text-sm mb-1">{c.label}</h3>
              <p className="font-medium text-sm">{c.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="container pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-heading font-bold">Send a Message</h2>
            </div>
            <p className="text-muted-foreground mb-6">Fill in the form below and we'll respond within 24 hours.</p>
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><Label>Full Name</Label><Input placeholder="Muhammad Ahmed" className="mt-1" required /></div>
                <div><Label>Email</Label><Input type="email" placeholder="email@example.com" className="mt-1" required /></div>
              </div>
              <div><Label>Phone (Optional)</Label><Input placeholder="+92 300 1234567" className="mt-1" /></div>
              <div><Label>Subject</Label><Input placeholder="How can we help?" className="mt-1" required /></div>
              <div>
                <Label>Message</Label>
                <textarea className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[120px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Write your message here..." required />
              </div>
              <Button type="submit" className="w-full bg-gradient-brand text-primary-foreground border-0 h-11">
                <Send className="h-4 w-4 mr-2" /> Send Message
              </Button>
            </form>
          </div>

          {/* FAQ + Map */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-heading font-bold">Frequently Asked</h2>
              </div>
              <p className="text-muted-foreground mb-6">Quick answers to common questions.</p>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-card rounded-xl border border-border overflow-hidden">
                    <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left text-sm font-medium hover:bg-muted/50 transition-colors">
                      {faq.q}
                      <span className={`text-muted-foreground transition-transform ${expandedFaq === i ? "rotate-45" : ""}`}>+</span>
                    </button>
                    {expandedFaq === i && (
                      <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed animate-fade-in">{faq.a}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border h-[240px] bg-muted relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217896.7230599498!2d74.17288859453126!3d31.483103700000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1710000000000"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Dexent Store Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="bg-gradient-brand py-12">
        <div className="container flex flex-col md:flex-row items-center justify-center gap-6 text-primary-foreground text-center md:text-left">
          <Headphones className="h-10 w-10" />
          <div>
            <h3 className="font-heading font-bold text-xl">Need Immediate Help?</h3>
            <p className="opacity-80 text-sm">Call us at +92 300 1234567 — available Mon–Sat, 10am–8pm PKT</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
