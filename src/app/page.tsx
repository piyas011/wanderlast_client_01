import CtaBanner from "@/components/CtaBanner";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import HeroSection from "@/components/HeroSection";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <div className="mt-8">
      <HeroSection />
      <FeaturedDestinations />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
    </div>
  );
}
