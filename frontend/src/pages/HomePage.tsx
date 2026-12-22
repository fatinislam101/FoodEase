import { AiAssistantSection } from '../components/home/AiAssistantSection';
import { CategorySection } from '../components/home/CategorySection';
import { FeaturedRestaurantsSection } from '../components/home/FeaturedRestaurantsSection';
import { HeroSection } from '../components/home/HeroSection';
import { PopularDishesSection } from '../components/home/PopularDishesSection';
import { PromoBannerSection } from '../components/home/PromoBannerSection';
import { ApiHealthStatus } from '../components/common/ApiHealthStatus';

export function HomePage() {
  return (
    <div className="space-y-12 sm:space-y-16">
      <HeroSection />
      <CategorySection />
      <PromoBannerSection />
      <FeaturedRestaurantsSection />
      <PopularDishesSection />
      <AiAssistantSection />
      <ApiHealthStatus />
    </div>
  );
}
