import { HeroSection } from "@/components/marketing/hero-section";
import { ProblemSection } from "@/components/marketing/problem-section";
import { SystemSection } from "@/components/marketing/system-section";
import { TwoPathsSection } from "@/components/marketing/two-paths-section";
import { PlatformPreviewSection } from "@/components/marketing/platform-preview-section";
import { PhilosophySection } from "@/components/marketing/philosophy-section";
import { CTASection } from "@/components/marketing/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SystemSection />
      <TwoPathsSection />
      <PlatformPreviewSection />
      <PhilosophySection />
      <CTASection />
    </>
  );
}
