import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface CTABannerProps {
  image: string;
  title: string;
  buttonText: string;
  buttonLink?: string;
}

const CTABanner = ({ image, title, buttonText, buttonLink = "/contact" }: CTABannerProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" />
      <div className="absolute inset-0 bg-black/65" />
      <div className={`relative z-10 text-center max-w-3xl mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8">
          {title}
        </h2>
        <Link
          to={buttonLink}
          className="inline-block px-10 py-4 font-body font-semibold text-sm gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
};

export default CTABanner;
