import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import CTABanner from "@/components/CTABanner";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import cityNight from "@/assets/city-night.jpg";
import luxuryInterior1 from "@/assets/luxury-interior-1.jpg";
import luxuryAerial from "@/assets/luxury-aerial.jpg";
import { Eye, Rocket, Link as LinkIcon } from "lucide-react";

const About = () => {
  const aboutRef = useScrollAnimation();
  const familyRef = useScrollAnimation();

  return (
    <>
      <HeroSection image={cityNight} title="About Vedaa Infratech" subtitle="Building Dreams, Delivering Excellence" />

      {/* About */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div ref={aboutRef.ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${aboutRef.isVisible ? "animate-fade-up" : "opacity-0"}`}>
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Who We Are</h2>
              <div className="luxury-divider mb-6" />
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Vedaa Infratech stands at the forefront of luxury real estate consulting, bridging 
                the gap between premium property developers and discerning investors across the globe.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                With offices in India, Dubai, and Australia, we offer a truly international perspective 
                on real estate investment, combined with deep local market knowledge that ensures every 
                client receives personalized, expert guidance.
              </p>
            </div>
            <div className="image-hover-zoom rounded-lg overflow-hidden">
              <img src={luxuryInterior1} alt="About Vedaa" className="w-full h-[400px] object-cover rounded-lg" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Our Vision & Mission" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Eye,
                title: "Our Vision",
                text: "To be the most trusted and sought-after luxury real estate consultancy, redefining how the world invests in premium properties.",
              },
              {
                icon: Rocket,
                title: "Our Mission",
                text: "To empower investors with unparalleled market insights, personalized strategies, and seamless end-to-end support for every real estate investment journey.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 border border-primary/30 rounded-lg bg-background hover:border-primary transition-all duration-500 group"
              >
                <item.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-heading font-bold text-foreground mb-4">{item.title}</h3>
                <p className="text-muted-foreground font-body leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Family */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto text-center" ref={familyRef.ref}>
          <div className={familyRef.isVisible ? "animate-fade-up" : "opacity-0"}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Our Family</h2>
            <div className="luxury-divider mx-auto mb-6" />
            <p className="text-muted-foreground font-body leading-relaxed max-w-2xl mx-auto mb-8">
              Our team of dedicated professionals brings together expertise from real estate, finance, 
              architecture, and technology to deliver an unmatched investment experience.
            </p>
            <a href="/contact" className="inline-block px-8 py-3.5 font-body font-semibold text-sm border border-primary text-primary rounded-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Visit the Team
            </a>
          </div>
        </div>
      </section>

      <CTABanner image={luxuryAerial} title="Be Right With Vedaa" buttonText="Get Started" />
    </>
  );
};

export default About;
