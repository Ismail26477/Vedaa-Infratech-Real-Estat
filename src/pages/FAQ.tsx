import HeroSection from "@/components/HeroSection";
import CTABanner from "@/components/CTABanner";
import cityNight from "@/assets/city-night.jpg";
import luxuryAerial from "@/assets/luxury-aerial.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    category: "Buying Process",
    items: [
      {
        q: "What is the process for buying property in Dubai?",
        a: "The process involves selecting a property, signing a Memorandum of Understanding (MOU), paying a deposit (usually 10%), obtaining a No Objection Certificate (NOC) from the developer, and transferring ownership at the Dubai Land Department (DLD). Vedaa Infratech guides you through every step.",
      },
      {
        q: "Can foreigners buy property in Dubai?",
        a: "Yes, foreigners can buy freehold property in designated areas across Dubai such as Dubai Marina, Downtown Dubai, Palm Jumeirah, and many more. There are no restrictions on nationality for freehold property purchases.",
      },
      {
        q: "What are off-plan properties?",
        a: "Off-plan properties are units purchased directly from the developer before construction is completed. They typically offer lower prices, flexible payment plans, and higher potential returns on investment compared to ready properties.",
      },
      {
        q: "How long does the buying process take?",
        a: "For ready properties, the process typically takes 2-4 weeks. For off-plan properties, you can secure your unit within a few days. Our team ensures all documentation and legal procedures are handled efficiently.",
      },
    ],
  },
  {
    category: "Visa & Residency",
    items: [
      {
        q: "Can I get a residency visa through property investment?",
        a: "Yes, Dubai offers a 2-year renewable residency visa for property investments of AED 750,000 or more, and a 10-year Golden Visa for investments of AED 2 million or above. This visa extends to your spouse and children.",
      },
      {
        q: "What are the benefits of a Golden Visa?",
        a: "The Golden Visa offers long-term residency (10 years), the ability to sponsor family members, no requirement for a national sponsor, and the freedom to stay outside the UAE for more than 6 months without losing your visa status.",
      },
    ],
  },
  {
    category: "Payment Plans",
    items: [
      {
        q: "What payment plans are available for off-plan properties?",
        a: "Most developers offer attractive payment plans including 60/40, 70/30, or even post-handover payment plans where you pay a portion after receiving your property. Some developers offer plans spread over 5-7 years.",
      },
      {
        q: "Are there any hidden charges when buying property?",
        a: "Standard charges include: DLD registration fee (4%), agency commission (2%), NOC fee (AED 500-5,000), and admin fees. Vedaa Infratech ensures complete transparency with no hidden costs — all charges are disclosed upfront.",
      },
      {
        q: "Can I get a mortgage to buy property in Dubai?",
        a: "Yes, UAE banks offer mortgages to both residents and non-residents. Residents can typically finance up to 80% of the property value, while non-residents can finance up to 60-65%. Our team can connect you with the best mortgage advisors.",
      },
    ],
  },
  {
    category: "Investment & Returns",
    items: [
      {
        q: "What kind of ROI can I expect from Dubai real estate?",
        a: "Dubai offers rental yields of 5-9% on average, significantly higher than most global cities. Prime locations like Dubai Marina, JVC, and Business Bay consistently deliver strong returns. Capital appreciation in premium developments can reach 20-40% over 3-5 years.",
      },
      {
        q: "Is Dubai real estate a safe investment?",
        a: "Dubai is one of the safest places to invest globally, backed by strong regulatory frameworks (RERA), a tax-free environment, political stability, and a growing economy. The market is transparent with all transactions regulated by the Dubai Land Department.",
      },
      {
        q: "Are there any taxes on property income in Dubai?",
        a: "No, Dubai has no income tax, no capital gains tax, and no property tax. You only pay a one-time registration fee (4%) at the time of purchase. This makes Dubai one of the most tax-efficient real estate markets in the world.",
      },
    ],
  },
  {
    category: "Legal Requirements",
    items: [
      {
        q: "What documents do I need to buy property?",
        a: "You need a valid passport, proof of address, bank statements (if applying for mortgage), and a signed Sales & Purchase Agreement (SPA). For companies, additional corporate documents may be required.",
      },
      {
        q: "Do I need to be physically present to buy property?",
        a: "No, you can complete the purchase remotely through a Power of Attorney (POA). Vedaa Infratech can facilitate the entire process on your behalf, from property selection to final registration.",
      },
    ],
  },
];

const FAQ = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      <HeroSection image={cityNight} title="Frequently Asked Questions" subtitle="Everything you need to know about investing in real estate" />

      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto" ref={ref}>
          <div className={isVisible ? "animate-fade-up" : "opacity-0"}>
            {faqs.map((section) => (
              <div key={section.category} className="mb-10">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                  {section.category}
                </h2>
                <div className="luxury-divider mb-6" />
                <Accordion type="single" collapsible className="space-y-3">
                  {section.items.map((item, i) => (
                    <AccordionItem
                      key={i}
                      value={`${section.category}-${i}`}
                      className="border border-border rounded-lg px-6 data-[state=open]:border-primary/30"
                    >
                      <AccordionTrigger className="text-left font-body font-semibold text-foreground hover:text-primary py-4">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground font-body leading-relaxed pb-4">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner image={luxuryAerial} title="Still Have Questions?" buttonText="Contact Us" />
    </>
  );
};

export default FAQ;
