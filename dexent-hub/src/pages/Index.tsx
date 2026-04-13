import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import PromoBar from "@/components/PromoBar";
import NewsletterSection from "@/components/NewsletterSection";

const Index = () => (
  <Layout>
    <HeroSection />
    <CategorySection />
    <FeaturedProducts />
    <PromoBar />
    <NewsletterSection />
  </Layout>
);

export default Index;
