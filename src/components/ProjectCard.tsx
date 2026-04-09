import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  tag: "LAUNCHED" | "UPCOMING";
  date: string;
  slug: string;
  delay?: number;
}

const ProjectCard = ({ image, title, description, slug, delay = 0 }: ProjectCardProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative rounded-lg overflow-hidden aspect-[4/5] transition-all duration-500 ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h3 className="text-xl md:text-2xl font-heading font-bold gold-text mb-3">{title}</h3>
        <p className="text-sm text-white/80 font-body mb-5 line-clamp-4">{description}</p>
        <Link
          to={`/project/${slug}`}
          className="inline-block w-fit px-6 py-2.5 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
