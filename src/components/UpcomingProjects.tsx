import { Link } from "react-router-dom";
import { MapPin, Home, Layers, CalendarClock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { allProjects, type Project } from "@/data/projects";
import LazyImage from "@/components/LazyImage";

const UpcomingProjects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const upcomingProjects = allProjects.filter((p) => p.tag === "UPCOMING" && p.location?.toLowerCase().includes("nagpur")).slice(0, 6);

  return (
    <section className="section-padding bg-card premium-texture">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={isVisible ? "animate-fade-up" : "opacity-0"}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-2">
            Upcoming Projects
          </h2>
          <p className="text-muted-foreground font-body mb-12">
            Be the first to invest in these exclusive new launches
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {upcomingProjects.map((p, i) => (
              <UpcomingCard key={p.slug} project={p} index={i} isVisible={isVisible} />
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link
              to="/projects"
              className="inline-block px-8 py-3 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const UpcomingCard = ({
  project: p,
  index,
  isVisible,
}: {
  project: Project;
  index: number;
  isVisible: boolean;
}) => (
  <div
    className="bg-background border border-border rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 group"
    style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateX(0)" : "translateX(-40px)",
      transition: `opacity 0.6s ease-out ${index * 0.12}s, transform 0.6s ease-out ${index * 0.12}s`,
    }}
  >
    <Link to={`/project/${p.slug}`}>
      <div className="relative image-hover-zoom aspect-[4/3] overflow-hidden rounded-t-xl">
        <LazyImage src={p.image} alt={p.title} className="w-full h-full object-cover" />
        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-body font-semibold gold-gradient text-primary-foreground rounded-sm flex items-center gap-1.5">
          <CalendarClock className="w-3.5 h-3.5" />
          {p.date}
        </span>
      </div>
    </Link>
    <div className="p-6">
      <h3 className="text-lg font-heading font-bold text-primary mb-4 leading-tight">
        {p.title}
      </h3>
      <div className="space-y-2 mb-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
          <Home className="w-4 h-4 text-primary/60" />
          <span>{p.propertyType}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
          <MapPin className="w-4 h-4 text-primary/60" />
          <span>{p.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
          <Layers className="w-4 h-4 text-primary/60" />
          <span>{p.sizes}</span>
        </div>
      </div>
      <Link
        to={`/project/${p.slug}`}
        className="inline-block px-6 py-2.5 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
      >
        Learn More
      </Link>
    </div>
  </div>
);

export default UpcomingProjects;
