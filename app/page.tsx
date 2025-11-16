import { DynamicBackground } from '@/components/backgrounds/DynamicBackground';
import {
  HeroSection,
  FeaturesSection,
  ComparisonSection,
  ProcessSection,
  RequirementsSection,
  VideosSection,
  StatsSection,
  TestimonialsSection,
  CTASection,
} from '@/components/home';

export default function Home() {
  return (
    <>
      <DynamicBackground type="all" interval={15000} />
      <div className="relative">
        <HeroSection />
        <FeaturesSection />
        <ComparisonSection />
        <ProcessSection />
        <RequirementsSection />
        <VideosSection />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
      </div>
    </>
  );
}
