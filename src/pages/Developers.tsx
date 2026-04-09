import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { developers } from "@/data/developers";
import DeveloperCard from "@/components/DeveloperCard";
import HeroSection from "@/components/HeroSection";
import cityNight from "@/assets/city-night.jpg";

const Developers = () => {
  const { ref, isVisible } = useScrollAnimation(0.05);

  return (
    <div className="min-h-screen">
      <HeroSection image={cityNight} title="Developers" />

      {/* Developer Cards Grid */}
      <section className="section-padding bg-background">
        <div
          ref={ref}
          className={`max-w-7xl mx-auto ${isVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
            {developers.map((dev) => (
              <DeveloperCard key={dev.slug} developer={dev} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Developers;
