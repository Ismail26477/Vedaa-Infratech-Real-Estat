import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import EnquireForm from "@/components/EnquireForm";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import cityNight from "@/assets/city-night.jpg";
import { Phone, Mail, Info, MapPin } from "lucide-react";

const contactCards = [
  { icon: Phone, title: "Call Us", detail: "+91 XXXXXXXXXX" },
  { icon: Mail, title: "Mail Us", detail: "info@vedaainfratech.com" },
  { icon: Info, title: "Working Hours", detail: "Mon - Sat: 9AM - 7PM" },
  { icon: MapPin, title: "Location", detail: "Nagpur, Maharashtra" },
];

const Contact = () => {
  const cardsRef = useScrollAnimation();

  return (
    <>
      <HeroSection image={cityNight} title="Contact Us" subtitle="We'd love to hear from you" />

      {/* Contact Cards */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div ref={cardsRef.ref} className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 ${cardsRef.isVisible ? "animate-fade-up" : "opacity-0"}`}>
            {contactCards.map((c) => (
              <div key={c.title} className="p-6 bg-card border border-border rounded-lg text-center hover:border-primary/30 transition-all duration-300 group">
                <c.icon className="w-8 h-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{c.detail}</p>
              </div>
            ))}
          </div>

          {/* Contact Details + Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionTitle title="Get In Touch" align="left" />
              <div className="space-y-8">
                {[
                  { flag: "🇮🇳", name: "India Office", address: "Vedaa Infratech, Nagpur, Maharashtra", phone: "+91 XXXXXXXXXX" },
                  { flag: "🇦🇪", name: "Dubai Office", address: "Business Bay, Dubai, UAE", phone: "+971 XXXXXXXXXX" },
                  { flag: "🇦🇺", name: "Australia Office", address: "Sydney, Australia", phone: "+61 XXXXXXXXXX" },
                ].map((office) => (
                  <div key={office.name} className="p-6 border border-border rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{office.flag}</span>
                      <h3 className="font-heading font-semibold text-foreground">{office.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground font-body mb-1">{office.address}</p>
                    <p className="text-sm text-primary font-body">{office.phone}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle title="Send Us a Message" align="left" />
              <EnquireForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d238132.80815498954!2d78.91539699033774!3d21.16139438003402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Vedaa Infratech Location"
        />
      </section>
    </>
  );
};

export default Contact;
