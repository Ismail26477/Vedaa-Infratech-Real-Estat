import { useState, useEffect, useCallback, useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    heading: "Exceptional Service & Professionalism",
    name: "Rajesh M.",
    location: "Mumbai",
    quote: "Vedaa Infratech exceeded my expectations! Their team was incredibly knowledgeable and guided me through every step of my home-buying journey. Highly recommend!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=11",
  },
  {
    heading: "Smooth & Hassle-Free Experience",
    name: "Priya S.",
    location: "Dubai",
    quote: "From the initial consultation to the final signing, everything was seamless. The team found me the perfect property in Downtown Dubai, and the entire process was stress-free.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=5",
  },
  {
    heading: "Expert Investment Advice",
    name: "Ahmed K.",
    location: "Dubai",
    quote: "I was looking for an off-plan property with high ROI potential, and Vedaa helped me find the best deal. Their market knowledge and transparency made all the difference!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    heading: "Trusted Real Estate Partner",
    name: "Sneha K.",
    location: "Bangalore",
    quote: "The attention to detail and transparency throughout the buying process gave me complete confidence. Vedaa truly understands what luxury living means and delivers excellence.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=9",
  },
  {
    heading: "Outstanding Global Perspective",
    name: "Michael C.",
    location: "Sydney",
    quote: "Vedaa's global perspective combined with local market knowledge makes them the ideal partner for international real estate investment. Highly recommended for NRI investors.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=33",
  },
  {
    heading: "World-Class Property Selection",
    name: "Anita D.",
    location: "Pune",
    quote: "The range of premium properties Vedaa offered was impressive. They matched my budget and preferences perfectly. I couldn't be happier with my new apartment in Pune!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=16",
  },
  {
    heading: "Transparent & Honest Dealings",
    name: "Farhan J.",
    location: "Hyderabad",
    quote: "What sets Vedaa apart is their honesty. No hidden charges, no surprises. They walked me through every document and ensured I understood every detail before signing.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=53",
  },
  {
    heading: "Incredible After-Sales Support",
    name: "Kavita R.",
    location: "Delhi NCR",
    quote: "Even after the purchase, Vedaa's team stayed in touch and helped with interiors and property management. Their after-sales service is truly remarkable.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=26",
  },
  {
    heading: "Perfect for First-Time Buyers",
    name: "Ravi T.",
    location: "Nagpur",
    quote: "As a first-time buyer, I was nervous about the process. Vedaa made it so easy and guided me patiently. I now own a beautiful home thanks to their expertise!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=60",
  },
  {
    heading: "Best ROI on My Investment",
    name: "Sunita P.",
    location: "Navi Mumbai",
    quote: "I invested in an off-plan project recommended by Vedaa two years ago, and the returns have been phenomenal. Their market analysis is spot-on.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=20",
  },
  {
    heading: "Luxury Redefined",
    name: "Omar H.",
    location: "Abu Dhabi",
    quote: "Vedaa introduced me to properties I didn't even know existed. The luxury villas they showcased were breathtaking. A truly premium experience from start to finish.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=14",
  },
  {
    heading: "Reliable & Responsive Team",
    name: "Deepak S.",
    location: "Mumbai",
    quote: "Every query I had was answered within hours. The team is extremely responsive and professional. They made buying property feel effortless.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=57",
  },
];

const TestimonialsCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const { ref, isVisible } = useScrollAnimation();
  const trackRef = useRef<HTMLDivElement>(null);

  const total = testimonials.length;
  // Show 1 on mobile, 3 on desktop
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(window.innerWidth < 768 ? 1 : 3);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  // Items: [clone last few] + [originals] + [clone first few]
  const cloneBefore = testimonials.slice(-visibleCount);
  const cloneAfter = testimonials.slice(0, visibleCount);
  const allItems = [...cloneBefore, ...testimonials, ...cloneAfter];
  const offset = visibleCount; // starting offset because of cloned items

  const next = useCallback(() => {
    setIsTransitioning(true);
    setCurrent((c) => c + 1);
  }, []);

  const prev = useCallback(() => {
    setIsTransitioning(true);
    setCurrent((c) => c - 1);
  }, []);

  // Handle seamless looping
  useEffect(() => {
    if (current >= total) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrent(0);
      }, 500);
      return () => clearTimeout(timeout);
    }
    if (current < 0) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrent(total - 1);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [current, total]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const translateX = ((current + offset) * (100 / visibleCount));

  const dotIndex = ((current % total) + total) % total;

  return (
    <section className="section-padding bg-background premium-texture">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 text-center">
            Testimonials
          </h2>
          <div className="luxury-divider mx-auto mb-12" />

          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prev}
              className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/40 transition-all duration-300 hover:scale-110"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={next}
              className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/40 transition-all duration-300 hover:scale-110"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>

            {/* Sliding Cards */}
            <div className="overflow-hidden px-4">
              <div
                ref={trackRef}
                className={`flex ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
                style={{
                  transform: `translateX(-${translateX}%)`,
                }}
              >
                {allItems.map((t, i) => (
                  <div
                    key={`testimonial-${i}`}
                    className="px-3 flex-shrink-0"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <div className="bg-card border border-border rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:border-primary/20 flex flex-col justify-between min-h-[320px] h-full">
                      <div>
                        <h3 className="font-heading font-bold text-foreground text-lg mb-4">
                          {t.heading}
                        </h3>
                        <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                          "{t.quote}"
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                        />
                        <div>
                          <p className="font-heading font-semibold text-foreground text-sm">
                            {t.name}
                          </p>
                          <p className="text-xs text-muted-foreground font-body">{t.location}</p>
                        </div>
                        <div className="flex gap-0.5 ml-auto">
                          {Array.from({ length: t.rating }).map((_, si) => (
                            <svg key={si} className="w-4 h-4 text-amber-500 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: total }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIsTransitioning(true);
                    setCurrent(i);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === dotIndex ? "gold-gradient w-8" : "bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
