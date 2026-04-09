import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import vedaaLogo from "@/assets/vedaa-logo.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Why Invest", path: "/investors" },
  {
    label: "Projects",
    path: "/projects",
    dropdown: [
      { label: "All Projects", path: "/projects" },
      { label: "Launched", path: "/projects?filter=launched" },
      { label: "Upcoming", path: "/projects?filter=upcoming" },
      { label: "Compare Properties", path: "/compare" },
    ],
  },
  { label: "Developers", path: "/developers" },
  { label: "Areas", path: "/areas" },
  { label: "About Us", path: "/about" },
  { label: "Australian Investors", path: "/investors" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0a] border-b border-white/10 shadow-lg"
          : "bg-[#0a0a0a]/95 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-24 lg:h-20">
        {/* Mobile: Menu left */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>

        {/* Logo - centered on mobile */}
        <Link to="/" className="flex items-center gap-2 lg:mr-auto">
          <img src={vedaaLogo} alt="Vedaa Infratech" className="h-20 lg:h-32 w-auto mix-blend-lighten" />
        </Link>

        {/* Mobile: Call button right */}
        <a
          href="tel:+971000000000"
          className="lg:hidden text-white p-2"
          aria-label="Call us"
        >
          <Phone className="w-6 h-6" />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link
                  to={link.path}
                  className={`px-3 py-2 text-sm font-body font-medium transition-colors duration-300 flex items-center gap-1 ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-white/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                  <ChevronDown className="w-3 h-3" />
                </Link>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-[#0a0a0a] border border-white/10 rounded-md shadow-xl min-w-[180px] py-2 animate-fade-in">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.path}
                        className="block px-4 py-2 text-sm text-white/80 hover:text-primary hover:bg-white/5 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.path}
                className={`px-3 py-2 text-sm font-body font-medium transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-white/80 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/contact"
            className="px-6 py-2.5 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm transition-all duration-300 gold-glow-hover hover:scale-105"
          >
            Enquire Now
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/98 backdrop-blur-md border-t border-white/10 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className={`block px-4 py-3 text-sm font-body font-medium rounded-sm transition-colors ${
                  location.pathname === link.path
                    ? "text-primary bg-white/10"
                    : "text-white/80 hover:text-primary hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block mt-4 px-6 py-3 text-sm font-body font-semibold gold-gradient text-primary-foreground rounded-sm text-center"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
