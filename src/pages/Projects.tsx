import { useState, useMemo } from "react";
import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import cityNight from "@/assets/city-night.jpg";
import { allProjects, countries } from "@/data/projects";

const Projects = () => {
  const [country, setCountry] = useState("");
  const [location, setLocation] = useState("");
  const [developer, setDeveloper] = useState("");
  const [status, setStatus] = useState("");

  const filteredByCountry = useMemo(() => {
    return country ? allProjects.filter((p) => p.country === country) : allProjects;
  }, [country]);

  const locations = useMemo(() => [...new Set(filteredByCountry.map((p) => p.location))], [filteredByCountry]);
  const developers = useMemo(() => [...new Set(filteredByCountry.map((p) => p.developer))], [filteredByCountry]);
  const launchedCount = useMemo(() => filteredByCountry.filter((p) => p.tag === "LAUNCHED").length, [filteredByCountry]);
  const upcomingCount = useMemo(() => filteredByCountry.filter((p) => p.tag === "UPCOMING").length, [filteredByCountry]);

  const filtered = useMemo(() => {
    return filteredByCountry.filter((p) => {
      if (location && p.location !== location) return false;
      if (developer && p.developer !== developer) return false;
      if (status && p.tag !== status) return false;
      return true;
    });
  }, [filteredByCountry, location, developer, status]);

  const selectClass =
    "w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer";

  return (
    <>
      <HeroSection image={cityNight} title="Projects" subtitle="Explore our premium real estate portfolio" />

      {/* Filters */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
            <div>
              <label className="block text-sm font-heading font-semibold text-primary mb-2">Country</label>
              <select value={country} onChange={(e) => { setCountry(e.target.value); setLocation(""); setDeveloper(""); }} className={selectClass}>
                <option value="">All Countries</option>
                {countries.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-2">Locations</label>
              <select value={location} onChange={(e) => setLocation(e.target.value)} className={selectClass}>
                <option value="">- Select Locations -</option>
                {locations.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-2">Developers</label>
              <select value={developer} onChange={(e) => setDeveloper(e.target.value)} className={selectClass}>
                <option value="">- Select Developers -</option>
                {developers.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-2">Project</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className={selectClass}>
                <option value="">- Select Project -</option>
                <option value="LAUNCHED">Launched ({launchedCount})</option>
                <option value="UPCOMING">Upcoming ({upcomingCount})</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} image={p.image} title={p.title} description={p.description} tag={p.tag} date={p.date} slug={p.slug} delay={i * 0.1} />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground font-body py-12">No projects match your filters.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
