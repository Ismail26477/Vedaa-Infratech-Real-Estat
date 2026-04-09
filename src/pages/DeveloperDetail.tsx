import { useParams, Link } from "react-router-dom";
import { developers } from "@/data/developers";
import { allProjects } from "@/data/projects";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import cityNight from "@/assets/city-night.jpg";
import LazyImage from "@/components/LazyImage";
import ProjectCard from "@/components/ProjectCard";

const DeveloperDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const developer = developers.find((d) => d.slug === slug);
  const { ref, isVisible } = useScrollAnimation();

  const developerProjects = allProjects.filter((p) => p.developerSlug === slug);

  if (!developer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Developer Not Found</h1>
          <Link to="/developers" className="text-primary hover:underline font-body">
            ← Back to Developers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[340px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <img src={cityNight} alt={developer.fullName} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0a0a0a]/70" />
        <div className="relative z-10 text-center">
          <img
            src={developer.logo}
            alt={`${developer.name} logo`}
            className="h-12 w-auto mx-auto mb-4 brightness-0 invert"
          />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white">
            {developer.fullName}
          </h1>
          <div className="w-20 h-0.5 gold-gradient mx-auto mt-4" />
        </div>
      </section>

      {/* Info Table */}
      <section className="section-padding bg-background">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto ${isVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <div className="border border-border rounded-lg overflow-hidden mb-12">
            <table className="w-full">
              <tbody>
                <tr className="border-b border-border">
                  <td className="px-6 py-4 text-sm font-body font-semibold tracking-wider text-muted-foreground uppercase">Country of Origin</td>
                  <td className="px-6 py-4 text-sm font-body text-foreground">{developer.country}</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-6 py-4 text-sm font-body font-semibold tracking-wider text-muted-foreground uppercase">Year Established</td>
                  <td className="px-6 py-4 text-sm font-body text-foreground">{developer.yearEstablished}</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-body font-semibold tracking-wider text-muted-foreground uppercase">Founder</td>
                  <td className="px-6 py-4 text-sm font-body text-foreground">{developer.founder}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mission Banner */}
          <div className="gold-gradient rounded-lg p-8 flex flex-col md:flex-row items-center gap-6 mb-16">
            <img
              src={developer.logo}
              alt={`${developer.name} logo`}
              className="h-10 w-auto shrink-0 brightness-0 invert"
            />
            <div>
              <h3 className="text-lg font-heading font-bold text-primary-foreground mb-1">Mission</h3>
              <p className="text-sm font-body text-primary-foreground/90 leading-relaxed">{developer.mission}</p>
            </div>
          </div>

          {/* About Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-body text-muted-foreground mb-1">{developer.fullName} ——</p>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">
                About {developer.name}
              </h2>
              <p className="text-sm font-body text-muted-foreground leading-relaxed">
                {developer.description}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <LazyImage
                src={developer.image}
                alt={`${developer.fullName} project 1`}
                className="w-full h-48 object-cover rounded-lg col-span-2"
              />
              <LazyImage
                src={`${developer.image}&fit=crop&crop=top`}
                alt={`${developer.fullName} project 2`}
                className="w-full h-36 object-cover rounded-lg"
              />
              <LazyImage
                src={`${developer.image}&fit=crop&crop=center`}
                alt={`${developer.fullName} project 3`}
                className="w-full h-36 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Developer Projects */}
          {developerProjects.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">
                Projects by {developer.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {developerProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    slug={project.slug}
                    image={project.image}
                    title={project.title}
                    description={project.description}
                    tag={project.tag}
                    date={project.date}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Back Link */}
          <div className="mt-16 text-center">
            <Link
              to="/developers"
              className="inline-block px-8 py-3 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm gold-glow-hover hover:scale-105 transition-all duration-300"
            >
              ← Back to All Developers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DeveloperDetail;
