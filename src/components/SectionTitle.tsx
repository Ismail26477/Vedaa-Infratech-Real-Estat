import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionTitle = ({ title, subtitle, align = "center" }: SectionTitleProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"} ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
        {title}
      </h2>
      <div className={`luxury-divider mb-4 ${align === "center" ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className="text-muted-foreground font-body text-base md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
