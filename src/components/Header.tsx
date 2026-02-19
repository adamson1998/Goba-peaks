import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Track scroll position for header background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Accommodation", href: "/accommodation" },
    { name: "Gallery", href: "/amenities" },
    { name: "About Us", href: "/about" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);

    // Handle hash links on the home page
    if (href.startsWith("/#")) {
      if (location.pathname === "/") {
        const element = document.querySelector(href.replace("/", ""));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }

    // If the link points to a route (like /about) and we're already on the home page,
    // allow React Router to handle it — nothing else is needed here.
  };

  const navigateToBook = () => {
    window.location.href = "/booking";
    setIsMobileMenuOpen(false);
  };

  // Determine if we're on home page for styling
  const isHomePage = location.pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-elegant py-3 sm:py-4"
          : "bg-background/90 backdrop-blur-sm shadow-lg py-4 sm:py-6"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-3 font-serif text-xl sm:text-2xl md:text-3xl tracking-wider flex-shrink-0"
        >
          <img
            src={logo}
            alt="Goba Peaks Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 object-contain"
          />
          <span className="text-foreground hidden sm:inline">
            GOBA PEAKS
          </span>
          <span className="text-foreground sm:hidden text-sm">
            GOBA PEAKS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm tracking-widest uppercase transition-colors duration-300 hover:text-gold text-foreground"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/booking">
            <Button variant="gold" size="default" className="ml-4">
              Book Now
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 bg-background rounded-md border border-gold/30 hover:bg-gold/10 hover:border-gold/50 transition-all duration-300 flex-shrink-0 ml-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="text-foreground" size={20} />
          ) : (
            <Menu className="text-foreground" size={20} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-background shadow-elegant border-t border-gold/20 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 py-4" : "max-h-0 py-0"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-xs sm:text-sm tracking-widest uppercase text-foreground hover:text-gold transition-colors duration-300 py-2 px-2 hover:bg-gold/5 rounded"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/booking" className="pt-2">
            <Button variant="gold" size="sm" className="w-full">
              Book Now
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
