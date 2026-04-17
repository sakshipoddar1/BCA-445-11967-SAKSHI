import HeroCarousel from "@/components/home/hero-carousal";
import TrustBadges from "@/components/home/trust-badges";
import CategoryGrid from "@/components/home/category-grid";
import FeaturedStyles from "@/components/home/featured-styles";
import PromoBanner from "@/components/home/promo-banner";
import GiftingEdit from "@/components/home/gifting-edit";
import MiddleBanner from "@/components/home/middle-banner";
import ShopByBond from "@/components/home/shop-by-bond";
import ProductCarousel from "@/components/home/product-carousel";
import SecondaryBanner from "@/components/home/secondary-banner";
import TopStyles from "@/components/home/top-styles";
import CustomerStories from "@/components/home/customer-stories"; // <-- 1. Imported Customer Stories
import FounderStory from "@/components/home/founder-story";
import InstaFeed from "@/components/home/insta-feed";
import Newsletter from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Capture Attention */}
      <HeroCarousel />
      {/* 2. Brand Trust Section */}
      <TrustBadges />
      {/* 3. Quick Category Navigation */}
      <CategoryGrid />
      {/* 4. Jewels Top Styles (Promotional Grid) */}
      <FeaturedStyles />
      {/* 5. Promotional Banner (Gift Combos) */}
      <PromoBanner />
      {/* 6. Targeted Gifting Section */}
      <GiftingEdit />
      {/* 7. Middle Banner Overlay */}
      <MiddleBanner />
      {/* 8. Shop By Bond Categories */}
      <ShopByBond />
      {/* 9. Product Carousel (Occasions/Styles) */}
      <ProductCarousel title="For Every You" />
      {/* 10. Secondary Visual Banner */}
      <SecondaryBanner />
      {/* 11. New Arrivals / Dynamic Products */}
      <TopStyles />
      {/* 12. NEW: Customer Stories (Social Proof) */}
      <CustomerStories /> {/* <-- 2. Added here! */}
      {/* 13. Founder's Story & Brand Message */}
      <FounderStory />
      {/* 14. Social Proof / Instagram Feed */}
      <InstaFeed />
      {/* 15. Newsletter Lead Capture */}
      <Newsletter />
    </main>
  );
}
