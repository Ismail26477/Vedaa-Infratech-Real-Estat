import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyImage from "@/components/LazyImage";

interface AreaCardProps {
  name: string;
  image: string;
  delay?: number;
}

const AreaCard = ({ name, image, delay = 0 }: AreaCardProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative aspect-square rounded-lg overflow-hidden cursor-pointer image-hover-zoom ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      <LazyImage src={image} alt={name} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-all duration-500" />
      <div className="absolute inset-0 flex items-center justify-center">
        <h3 className="text-lg md:text-xl font-heading font-bold text-white text-center px-4 group-hover:scale-110 transition-transform duration-500">
          {name}
        </h3>
      </div>
    </div>
  );
};

export default AreaCard;
