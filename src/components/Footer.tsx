import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer ref={footerRef} className="bg-charcoal py-16 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div
            className={`lg:col-span-1 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <a
              href="#home"
              className="font-serif text-2xl tracking-wider block mb-4"
            >
              <span className="text-ivory">GOBA PEAKS</span>
            </a>
            <p className="text-ivory/60 text-sm leading-relaxed mb-6">
              Experience the art of luxury hospitality where every detail is
              crafted for your comfort and delight.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
             
              <a
                href="https://www.instagram.com/goba_peaks?igsh=ZnNyMjlrczRzeDhm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center text-ivory/60 hover:border-gold hover:text-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <h4 className="font-serif text-ivory text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "#home" },
                { name: "Accommodation", href: "#accommodation" },
                { name: "Amenities", href: "#amenities" },
                { name: "Book Now", href: "/booking" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <h4 className="font-serif text-ivory text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-ivory/60 text-sm">
                   Goba Peak road
                  <br />
                  Goba
                </span>
              </li>
              <li>
                <a
                  href="tel:+255759007189"
                  className="flex items-center gap-3 text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                >
                  <Phone className="w-5 h-5 text-gold shrink-0" />
                  +255759007189
                </a>
              </li>
              <li>
                <a
                  href="mailto:gobapeaks@whistlingwoods.co.tz"
                  className="flex items-center gap-3 text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                >
                  <Mail className="w-5 h-5 text-gold shrink-0" />
                  gobapeaks@whistlingwoods.co.tz
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <h4 className="font-serif text-ivory text-lg mb-6">Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-ivory/60">
                <span className="text-ivory/80">Reception:</span> 24/7
              </li>
  
              <li className="text-ivory/60">
                <span className="text-ivory/80">Fitness-Gym:</span> 6AM - 9:00PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`mt-12 pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <p className="text-ivory/40 text-sm">
            © {currentYear} Goba Peaks. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-ivory/40 text-sm hover:text-gold transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-ivory/40 text-sm hover:text-gold transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
