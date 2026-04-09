import { Link } from "react-router-dom";

interface HeroSectionProps {
  image: string;
  title: string;
  subtitle?: string;
  showButtons?: boolean;
  fullHeight?: boolean;
}

const HeroSection = ({ image, title, subtitle, showButtons = false, fullHeight = false }: HeroSectionProps) => (
  <section className={`relative ${fullHeight ? "h-screen min-h-[500px]" : "h-[40vh] md:h-[70vh] min-h-[200px] max-h-[600px]"} flex items-center justify-center overflow-hidden`}>
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover"
      loading="eager"
    />
    <div className="absolute inset-0 bg-black/60" />
    <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 animate-fade-up">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg md:text-xl text-white/80 font-body mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          {subtitle}
        </p>
      )}
      {showButtons && (
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <Link
            to="/contact"
            className="px-8 py-3.5 font-body font-semibold text-sm gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
          >
            Enquire Now
          </Link>
          <Link
            to="/projects"
            className="px-8 py-3.5 font-body font-semibold text-sm border border-white/70 text-white rounded-sm hover:bg-white hover:text-foreground transition-all duration-300"
          >
            Explore Projects
          </Link>
        </div>
      )}
    </div>
  </section>
);

export default HeroSection;
