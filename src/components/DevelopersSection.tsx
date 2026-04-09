import { useScrollAnimation } from "@/hooks/useScrollAnimation";

import emaarLogo from "@/assets/logos/emaar-logo.png";
import damacLogo from "@/assets/logos/damac-logo.png";
import sobhaLogo from "@/assets/logos/sobha-logo.png";
import aziziLogo from "@/assets/logos/azizi-logo.png";
import aradaLogo from "@/assets/logos/arada-logo.png";
import binghatti from "@/assets/logos/binghatti-logo.png";
import ellingtonLogo from "@/assets/logos/ellington-logo.png";
import omniyatLogo from "@/assets/logos/omniyat-logo.png";
import magLogo from "@/assets/logos/mag-logo.png";
import meraasLogo from "@/assets/logos/meraas-logo.png";
import nakheelLogo from "@/assets/logos/nakheel-logo.png";
import aldarLogo from "@/assets/logos/aldar-logo.png";
import danubeLogo from "@/assets/logos/danube-logo.png";
import samanaLogo from "@/assets/logos/samana-logo.png";
import tigerLogo from "@/assets/logos/tiger-logo.png";

const logos = [
  { name: "Emaar", src: emaarLogo },
  { name: "Damac", src: damacLogo },
  { name: "Sobha", src: sobhaLogo },
  { name: "Azizi", src: aziziLogo },
  { name: "Arada", src: aradaLogo },
  { name: "Binghatti", src: binghatti },
  { name: "Ellington", src: ellingtonLogo },
  { name: "Omniyat", src: omniyatLogo },
  { name: "MAG", src: magLogo },
  { name: "Meraas", src: meraasLogo },
  { name: "Nakheel", src: nakheelLogo },
  { name: "Aldar", src: aldarLogo },
  { name: "Danube", src: danubeLogo },
  { name: "Samana", src: samanaLogo },
  { name: "Tiger", src: tigerLogo },
];

const DevelopersSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const doubled = [...logos, ...logos];

  return (
    <section className="section-padding bg-card overflow-hidden">
      <div
        ref={ref}
        className={`text-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
          Developers
        </h2>
        <div className="luxury-divider mx-auto mb-12" />

        <div className="overflow-hidden relative py-6">
          <div className="flex items-center gap-16 w-max animate-[scroll-left_40s_linear_infinite]">
            {doubled.map((logo, i) => (
              <img
                key={`${logo.name}-${i}`}
                src={logo.src}
                alt={logo.name}
                className="h-10 md:h-14 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-default select-none grayscale hover:grayscale-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopersSection;
