import { useState, useMemo } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { allProjects, countries } from "@/data/projects";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, ChevronDown, ChevronUp } from "lucide-react";

const MapSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [countryFilter, setCountryFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [developerFilter, setDeveloperFilter] = useState("");

  const filteredByCountry = useMemo(() => {
    return countryFilter ? allProjects.filter((p) => p.country === countryFilter) : allProjects;
  }, [countryFilter]);

  const locations = useMemo(() => [...new Set(filteredByCountry.map((p) => p.location))], [filteredByCountry]);
  const developers = useMemo(() => [...new Set(filteredByCountry.map((p) => p.developer))], [filteredByCountry]);

  const filtered = useMemo(() => {
    return filteredByCountry.filter((p) => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.location.toLowerCase().includes(search.toLowerCase())) return false;
      if (locationFilter && p.location !== locationFilter) return false;
      if (developerFilter && p.developer !== developerFilter) return false;
      return true;
    });
  }, [search, filteredByCountry, locationFilter, developerFilter]);

  const selectClass =
    "w-full px-3 py-2 border border-border rounded-sm bg-background text-foreground font-body text-xs focus:outline-none focus:border-primary transition-colors";

  return (
    <section className="bg-background">
      <div
        ref={ref}
        className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
      >
        <div className="flex flex-col lg:flex-row h-[600px]">
          {/* Sidebar with project listings */}
          <div className="lg:w-[380px] w-full bg-card border-r border-border overflow-y-auto flex flex-col">
            {/* Header */}
            <div className="p-4 gold-gradient">
              <h3 className="text-primary-foreground font-heading font-bold text-lg">
                Our Projects
              </h3>
            </div>

            {/* Search */}
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-border rounded-sm bg-background text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Filters Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-between px-4 py-2.5 gold-gradient text-primary-foreground font-heading font-semibold text-sm"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                FILTERS
              </span>
              {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {/* Filter Dropdowns */}
            {showFilters && (
              <div className="p-3 border-b border-border space-y-3 bg-muted/30">
                <div>
                  <label className="block text-xs font-heading font-semibold text-foreground mb-1">Country</label>
                  <select value={countryFilter} onChange={(e) => { setCountryFilter(e.target.value); setLocationFilter(""); setDeveloperFilter(""); }} className={selectClass}>
                    <option value="">All Countries</option>
                    {countries.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-heading font-semibold text-foreground mb-1">Location</label>
                  <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className={selectClass}>
                    <option value="">All Locations</option>
                    {locations.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-heading font-semibold text-foreground mb-1">Developer</label>
                  <select value={developerFilter} onChange={(e) => setDeveloperFilter(e.target.value)} className={selectClass}>
                    <option value="">All Developers</option>
                    {developers.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Project List */}
            <div className="divide-y divide-border flex-1 overflow-y-auto">
              {filtered.map((p) => (
                <Link
                  key={p.slug}
                  to={`/project/${p.slug}`}
                  className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-semibold text-foreground text-sm group-hover:text-primary transition-colors truncate">
                      {p.title}
                    </h4>
                    <p className="text-xs text-muted-foreground font-body">{p.location}</p>
                  </div>
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-20 h-14 object-cover rounded-md flex-shrink-0"
                    loading="lazy"
                  />
                </Link>
              ))}
              {filtered.length === 0 && (
                <p className="text-center text-muted-foreground font-body text-sm py-8">No projects found.</p>
              )}
            </div>
          </div>

          {/* Map */}
          <div className="flex-1 min-h-[300px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.3011806427!2d54.89782048906979!3d25.07628045498409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sin!4v1709000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Project locations map"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
