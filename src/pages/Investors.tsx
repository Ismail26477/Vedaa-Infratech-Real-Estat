import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import CTABanner from "@/components/CTABanner";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import heroDubai from "@/assets/hero-dubai.jpg";
import luxuryInterior2 from "@/assets/luxury-interior-2.jpg";
import luxuryAerial from "@/assets/luxury-aerial.jpg";
import { CheckCircle } from "lucide-react";

const bullets = [
  "Personalized investment plans tailored to your goals",
  "Deep market expertise across India and Dubai",
  "Local insights with global perspective",
  "Smooth and transparent buying process",
  "Post-purchase property management support",
];

const Investors = () => {
  const contentRef = useScrollAnimation();
  const bulletRef = useScrollAnimation();

  return (
    <>
      <HeroSection image={heroDubai} title="Invest With Confidence" subtitle="Discover lucrative real estate investment opportunities" />

      {/* CTA Button */}
      <section className="py-12 bg-card text-center">
        <Link
          to="/contact"
          className="inline-block px-10 py-4 font-body font-semibold text-sm gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
        >
          If You Are Looking To Invest In India — Click Here
        </Link>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div ref={contentRef.ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${contentRef.isVisible ? "animate-fade-up" : "opacity-0"}`}>
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Why Invest With Vedaa?
              </h2>
              <div className="luxury-divider mb-6" />
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                India's real estate market is poised for unprecedented growth. With rapid urbanization, 
                infrastructure development, and increasing demand for premium properties, now is the 
                perfect time to invest.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                Vedaa Infratech provides a curated selection of investment-grade properties that offer 
                exceptional returns, backed by thorough market research and due diligence.
              </p>
            </div>
            <div className="image-hover-zoom rounded-lg overflow-hidden">
              <img src={luxuryInterior2} alt="Investment" className="w-full h-[400px] object-cover rounded-lg" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Bullets */}
      <section className="section-padding bg-card">
        <div className="max-w-3xl mx-auto" ref={bulletRef.ref}>
          <div className={bulletRef.isVisible ? "animate-fade-up" : "opacity-0"}>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-8 text-center">
              What We Offer
            </h2>
            <div className="space-y-4">
              {bullets.map((b) => (
                <div key={b} className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-primary/30 transition-colors">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground font-body">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner image={luxuryAerial} title="Begin Your Investment Journey" buttonText="Contact Us" />
    </>
  );
};

export default Investors;
