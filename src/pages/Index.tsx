import { lazy, Suspense } from "react";
import heroDubai from "@/assets/hero-dubai.jpg";
import luxuryInterior1 from "@/assets/luxury-interior-1.jpg";
import luxuryExterior1 from "@/assets/luxury-exterior-1.jpg";
import luxuryInterior2 from "@/assets/luxury-interior-2.jpg";
import luxuryAerial from "@/assets/luxury-aerial.jpg";
import luxuryPool from "@/assets/luxury-pool.jpg";
import luxuryVilla from "@/assets/luxury-villa.jpg";
import cityNight from "@/assets/city-night.jpg";
import LazyImage from "@/components/LazyImage";
import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import AreaCard from "@/components/AreaCard";
import CTABanner from "@/components/CTABanner";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ProjectCarousel from "@/components/ProjectCarousel";
import UpcomingProjects from "@/components/UpcomingProjects";
import DevelopersSection from "@/components/DevelopersSection";
import MapSection from "@/components/MapSection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Target, BarChart3, Globe, HeadphonesIcon } from "lucide-react";

const areas = [
  { name: "Mumbai", image: luxuryExterior1 },
  { name: "Pune", image: luxuryVilla },
  { name: "Dubai Marina", image: luxuryAerial },
  { name: "Bangalore", image: luxuryInterior1 },
  { name: "Hyderabad", image: luxuryPool },
  { name: "Delhi NCR", image: cityNight },
  { name: "Nagpur", image: luxuryInterior2 },
  { name: "Navi Mumbai", image: heroDubai },
];

const features = [
  { icon: Target, title: "Tailored Investment Strategies", desc: "Custom plans aligned with your financial goals" },
  { icon: BarChart3, title: "Expert Market Insights", desc: "Data-driven analysis for informed decisions" },
  { icon: Globe, title: "Market Comparisons", desc: "Comprehensive evaluation across prime locations" },
  { icon: HeadphonesIcon, title: "Full Support", desc: "End-to-end assistance from inquiry to possession" },
];

const Index = () => {
  const aboutRef = useScrollAnimation();
  const whyRef = useScrollAnimation();

  return (
    <>
      <HeroSection
        image={heroDubai}
        title="Welcome to Vedaa Infratech"
        subtitle="Your Trusted Partner in Luxury Real Estate"
        showButtons
        fullHeight
      />

      {/* About Section */}
      <section className="section-padding bg-background premium-texture">
        <div className="max-w-7xl mx-auto">
          <div
            ref={aboutRef.ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              aboutRef.isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
                About Vedaa Infratech
              </h2>
              <div className="luxury-divider mb-6" />
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                Vedaa Infratech is a premier luxury real estate consultancy dedicated to curating 
                exceptional investment opportunities across India and the Middle East. With a legacy 
                of trust and an unwavering commitment to excellence, we connect discerning investors 
                with the finest properties in the most sought-after locations.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                Our team of seasoned professionals brings decades of combined expertise in real estate 
                advisory, market analysis, and property management, ensuring every investment decision 
                is backed by deep insights and personalized guidance.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 h-[500px]">
              <div className="image-hover-zoom rounded-lg row-span-2">
                <LazyImage src={luxuryInterior1} alt="Luxury interior" className="rounded-lg" />
              </div>
              <div className="image-hover-zoom rounded-lg">
                <LazyImage src={luxuryExterior1} alt="Luxury exterior" className="rounded-lg" />
              </div>
              <div className="image-hover-zoom rounded-lg">
                <LazyImage src={luxuryInterior2} alt="Luxury penthouse" className="rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Carousel */}
      <ProjectCarousel />

      {/* Upcoming Projects */}
      <UpcomingProjects />

      {/* Areas Section */}
      <section className="section-padding bg-background premium-texture">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Prime Locations"
            subtitle="Explore the most prestigious real estate destinations"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {areas.map((a, i) => (
              <AreaCard key={a.name} {...a} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Developers */}
      <DevelopersSection />
      <section className="section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <div
            ref={whyRef.ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
              whyRef.isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Why Choose Vedaa Infratech?
              </h2>
              <div className="luxury-divider mb-6" />
              <p className="text-muted-foreground font-body leading-relaxed text-lg">
                We combine global vision with local expertise to deliver unparalleled real estate 
                investment experiences. Our commitment to transparency, integrity, and client 
                satisfaction has made us the preferred choice for discerning investors worldwide.
              </p>
            </div>
            <div className="space-y-6">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <f.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground font-body">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        image={luxuryAerial}
        title="Start Your Investment Journey Today"
        buttonText="Get in Touch"
      />

      {/* Map Section */}
      <MapSection />
    </>
  );
};

export default Index;
