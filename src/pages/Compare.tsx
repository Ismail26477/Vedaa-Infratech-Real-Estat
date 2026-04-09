import { useState } from "react";
import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import cityNight from "@/assets/city-night.jpg";
import { allProjects, Project } from "@/data/projects";
import { X, Plus, CheckCircle, XCircle } from "lucide-react";

const MAX_COMPARE = 3;

const Compare = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const addProject = (slug: string) => {
    if (selected.length < MAX_COMPARE && !selected.includes(slug)) {
      setSelected([...selected, slug]);
    }
  };

  const removeProject = (slug: string) => {
    setSelected(selected.filter((s) => s !== slug));
  };

  const projects = selected.map((s) => allProjects.find((p) => p.slug === s)).filter(Boolean) as Project[];

  // Collect all unique amenities across selected projects
  const allAmenities = [...new Set(projects.flatMap((p) => p.amenities))].sort();

  return (
    <>
      <HeroSection image={cityNight} title="Compare Properties" subtitle="Select up to 3 properties to compare side-by-side" />

      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Project selector */}
          <div className="mb-10">
            <label className="block text-sm font-heading font-semibold text-foreground mb-3">
              Add a property to compare ({selected.length}/{MAX_COMPARE})
            </label>
            <select
              onChange={(e) => { addProject(e.target.value); e.target.value = ""; }}
              className="w-full max-w-md px-4 py-3 border border-border rounded-sm bg-background text-foreground font-body text-sm focus:outline-none focus:border-primary"
              disabled={selected.length >= MAX_COMPARE}
              value=""
            >
              <option value="">— Select a project —</option>
              {allProjects
                .filter((p) => !selected.includes(p.slug))
                .map((p) => (
                  <option key={p.slug} value={p.slug}>{p.title} — {p.location}</option>
                ))}
            </select>
          </div>

          {/* Selected chips */}
          {selected.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-8">
              {projects.map((p) => (
                <div key={p.slug} className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm font-body">
                  <span className="text-foreground font-semibold">{p.title}</span>
                  <button onClick={() => removeProject(p.slug)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Comparison table */}
          {projects.length >= 2 ? (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 border-b border-border font-heading font-semibold text-muted-foreground text-sm w-[200px]">Feature</th>
                    {projects.map((p) => (
                      <th key={p.slug} className="p-4 border-b border-border text-center">
                        <div className="w-full aspect-[16/9] rounded-lg overflow-hidden mb-3">
                          <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <Link to={`/project/${p.slug}`} className="font-heading font-bold text-foreground hover:text-primary transition-colors">
                          {p.title}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-body text-sm">
                  {[
                    { label: "Location", key: "location" },
                    { label: "Developer", key: "developer" },
                    { label: "Type", key: "propertyType" },
                    { label: "Price Range", key: "priceRange" },
                    { label: "Sizes", key: "sizes" },
                    { label: "Status", key: "tag" },
                    { label: "Launch Date", key: "date" },
                  ].map((row) => (
                    <tr key={row.key} className="border-b border-border hover:bg-card/50 transition-colors">
                      <td className="p-4 font-semibold text-muted-foreground">{row.label}</td>
                      {projects.map((p) => (
                        <td key={p.slug} className="p-4 text-center text-foreground">
                          {row.key === "tag" ? (
                            <span className={`px-3 py-1 text-xs font-semibold uppercase rounded-sm ${p.tag === "LAUNCHED" ? "gold-gradient text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                              {p.tag}
                            </span>
                          ) : (
                            (p as any)[row.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Amenities comparison */}
                  <tr className="border-b border-border">
                    <td colSpan={1 + projects.length} className="p-4 pt-8">
                      <h3 className="font-heading font-bold text-foreground text-lg">Amenities Comparison</h3>
                    </td>
                  </tr>
                  {allAmenities.map((amenity) => (
                    <tr key={amenity} className="border-b border-border hover:bg-card/50 transition-colors">
                      <td className="p-4 text-muted-foreground">{amenity}</td>
                      {projects.map((p) => (
                        <td key={p.slug} className="p-4 text-center">
                          {p.amenities.includes(amenity) ? (
                            <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16 bg-card rounded-xl border border-border">
              <Plus className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground font-body text-lg mb-2">
                Select at least 2 properties to compare
              </p>
              <p className="text-muted-foreground/60 font-body text-sm">
                Use the dropdown above to add properties
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Compare;
