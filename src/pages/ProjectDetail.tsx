import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { allProjects } from "@/data/projects";
import EnquireForm from "@/components/EnquireForm";
import CTABanner from "@/components/CTABanner";
import ImageLightbox from "@/components/ImageLightbox";
import BrochureModal from "@/components/BrochureModal";
import CurrencyConverter from "@/components/CurrencyConverter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import luxuryAerial from "@/assets/luxury-aerial.jpg";
import {
  MapPin,
  Calendar,
  Building2,
  Ruler,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Download,
  Expand,
} from "lucide-react";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = allProjects.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const detailsRef = useScrollAnimation();
  const amenitiesRef = useScrollAnimation();
  const floorRef = useScrollAnimation();

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-primary font-body hover:underline">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => setActiveImage((i) => (i + 1) % project.gallery.length);
  const prevImage = () => setActiveImage((i) => (i - 1 + project.gallery.length) % project.gallery.length);

  const infoItems = [
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Building2, label: "Type", value: project.propertyType },
    { icon: Ruler, label: "Sizes", value: project.sizes },
    { icon: IndianRupee, label: "Price", value: project.priceRange },
    { icon: Calendar, label: "Launch", value: project.date },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-24 pb-4 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-sm font-body text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
          <span>/</span>
          <span className="text-foreground">{project.title}</span>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="px-4 md:px-8 lg:px-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-xl overflow-hidden aspect-[16/9] md:aspect-[21/9] group">
            <img
              src={project.gallery[activeImage]}
              alt={`${project.title} - Image ${activeImage + 1}`}
              className="w-full h-full object-cover transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            {/* Expand button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-all z-10"
              aria-label="View full screen"
            >
              <Expand className="w-5 h-5" />
            </button>

            {/* Tag */}
            <div className="absolute top-6 left-6">
              <span className={`px-4 py-2 text-xs font-body font-semibold uppercase tracking-wider rounded-sm ${
                project.tag === "LAUNCHED" ? "gold-gradient text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}>
                {project.tag}
              </span>
            </div>

            {/* Nav arrows */}
            <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60" aria-label="Previous image">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60" aria-label="Next image">
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {project.gallery.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeImage ? "gold-gradient w-8" : "bg-white/50 hover:bg-white/80"}`}
                  aria-label={`View image ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {project.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                  i === activeImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="section-padding bg-card premium-texture pt-12">
        <div className="max-w-7xl mx-auto">
          <div ref={detailsRef.ref} className={`grid grid-cols-1 lg:grid-cols-3 gap-12 ${detailsRef.isVisible ? "animate-fade-up" : "opacity-0"}`}>
            {/* Main content */}
            <div className="lg:col-span-2">
              <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-2">
                {project.title}
              </h1>
              <p className="flex items-center gap-2 text-primary font-body mb-6">
                <MapPin className="w-4 h-4" /> {project.location}
              </p>
              <div className="luxury-divider mb-8" />
              <p className="text-muted-foreground font-body leading-relaxed text-lg mb-8">
                {project.longDescription}
              </p>

              {/* Info grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {infoItems.map((item) => (
                  <div key={item.label} className="p-4 bg-background rounded-lg border border-border">
                    <item.icon className="w-5 h-5 text-primary mb-2" />
                    <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-sm font-body font-semibold text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Enquiry sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 p-6 bg-background rounded-xl border border-border shadow-lg">
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">Interested?</h3>
                <p className="text-sm text-muted-foreground font-body mb-6">
                  Get in touch for pricing, availability, and site visits.
                </p>
                <EnquireForm />
                <button
                  onClick={() => setBrochureOpen(true)}
                  className="w-full mt-4 px-6 py-3 border border-primary text-primary font-body font-semibold text-sm rounded-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Brochure
                </button>
                <div className="mt-4">
                  <CurrencyConverter />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto" ref={amenitiesRef.ref}>
          <div className={amenitiesRef.isVisible ? "animate-fade-up" : "opacity-0"}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              World-Class Amenities
            </h2>
            <div className="luxury-divider mb-10" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {project.amenities.map((a) => (
                <div key={a} className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-body text-foreground">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Floor Plans */}
      <section className="section-padding bg-card premium-texture">
        <div className="max-w-7xl mx-auto" ref={floorRef.ref}>
          <div className={floorRef.isVisible ? "animate-fade-up" : "opacity-0"}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Floor Plans & Pricing
            </h2>
            <div className="luxury-divider mb-10" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.floorPlans.map((fp) => (
                <div key={fp.name} className="p-6 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group">
                  <h3 className="font-heading font-semibold text-foreground text-lg mb-3 group-hover:text-primary transition-colors">
                    {fp.name}
                  </h3>
                  <div className="luxury-divider mb-4 w-12" />
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-body">
                      <span className="text-muted-foreground">Size</span>
                      <span className="text-foreground font-medium">{fp.size}</span>
                    </div>
                    <div className="flex justify-between text-sm font-body">
                      <span className="text-muted-foreground">Price</span>
                      <span className="text-primary font-semibold">{fp.price}</span>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="block mt-6 text-center px-4 py-2.5 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-[1.02]"
                  >
                    Enquire Now
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner image={luxuryAerial} title="Schedule a Site Visit Today" buttonText="Book Now" />

      <ImageLightbox
        images={project.gallery}
        initialIndex={activeImage}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      <BrochureModal
        projectTitle={project.title}
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      />
    </>
  );
};

export default ProjectDetail;
