import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import vedaaLogo from "@/assets/vedaa-logo.png";

const Footer = () => (
  <footer className="bg-[#0a0a0a] border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div>
          <Link to="/">
            <img src={vedaaLogo} alt="Vedaa Infratech" className="h-28 w-auto mb-4 mix-blend-lighten" />
          </Link>
          <p className="text-white/60 text-sm font-body leading-relaxed mb-6">
            Your trusted partner in luxury real estate investment across India and Dubai.
          </p>
          <div className="space-y-3 text-sm text-white/60 font-body">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary" />
              <span>+91 XXXXXXXXXX</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary" />
              <span>info@vedaainfratech.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Nagpur, Maharashtra, India</span>
            </div>
          </div>
        </div>

        {/* Menu Links */}
        <div>
          <h4 className="text-sm font-body font-semibold text-white uppercase tracking-widest mb-6">
            Quick Links
          </h4>
          <div className="space-y-3">
            {[
              { label: "Home", path: "/" },
              { label: "About Us", path: "/about" },
              { label: "Projects", path: "/projects" },
              { label: "Areas", path: "/areas" },
              { label: "Investors", path: "/investors" },
              { label: "Compare", path: "/compare" },
              { label: "FAQ", path: "/faq" },
              { label: "Contact", path: "/contact" },
            ].map((l) => (
              <Link
                key={l.label}
                to={l.path}
                className="block text-sm text-white/60 hover:text-primary transition-colors font-body"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-sm font-body font-semibold text-white uppercase tracking-widest mb-6">
            Follow Us
          </h4>
          <div className="flex gap-4">
            {["Facebook", "Instagram", "LinkedIn", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all duration-300 text-xs font-body"
              >
                {s[0]}
              </a>
            ))}
          </div>
          <div className="mt-8">
            <h4 className="text-sm font-body font-semibold text-white uppercase tracking-widest mb-4">
              Offices
            </h4>
            <div className="text-sm text-white/60 font-body space-y-2">
              <p>🇮🇳 Nagpur, India</p>
              <p>🇦🇪 Business Bay, Dubai</p>
              <p>🇦🇺 Sydney, Australia</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-white/50 font-body">
        © {new Date().getFullYear()} Vedaa Infratech. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
