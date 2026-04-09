import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import AreaCard from "@/components/AreaCard";
import heroDubai from "@/assets/hero-dubai.jpg";
import luxuryExterior1 from "@/assets/luxury-exterior-1.jpg";
import luxuryVilla from "@/assets/luxury-villa.jpg";
import luxuryAerial from "@/assets/luxury-aerial.jpg";
import luxuryInterior1 from "@/assets/luxury-interior-1.jpg";
import luxuryPool from "@/assets/luxury-pool.jpg";
import cityNight from "@/assets/city-night.jpg";
import luxuryInterior2 from "@/assets/luxury-interior-2.jpg";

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

const Areas = () => (
  <>
    <HeroSection image={heroDubai} title="Prime Locations" subtitle="Explore the most prestigious real estate destinations" />

    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionTitle title="Explore Prime Locations" subtitle="Discover investment opportunities in the most sought-after destinations" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {areas.map((a, i) => (
            <AreaCard key={a.name} {...a} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Areas;
