import { Link } from "react-router-dom";
import { Developer } from "@/data/developers";
import LazyImage from "@/components/LazyImage";

const DeveloperCard = ({ developer }: { developer: Developer }) => {
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
      {/* Logo badge */}
      <div className="relative">
        <div className="absolute top-3 left-3 z-10 bg-surface-elevated/90 backdrop-blur-sm px-3 py-2 rounded shadow-md">
          <img
            src={developer.logo}
            alt={`${developer.name} logo`}
            className="h-5 w-auto max-w-[80px] object-contain"
          />
        </div>
        <div className="aspect-[4/3] overflow-hidden">
          <LazyImage
            src={developer.image}
            alt={developer.fullName}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 text-center">
        <h3 className="text-lg font-heading font-bold text-foreground mb-2">
          {developer.fullName}
        </h3>
        <p className="text-sm font-body text-muted-foreground leading-relaxed mb-4 line-clamp-3">
          {developer.description}
        </p>
        <Link
          to={`/developer/${developer.slug}`}
          className="inline-block px-5 py-2 text-xs font-body font-semibold tracking-wider gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default DeveloperCard;
