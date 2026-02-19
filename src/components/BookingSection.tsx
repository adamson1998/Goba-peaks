import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Phone, Mail } from "lucide-react";

const BookingSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="book"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-charcoal" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--gold)/0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--gold)/0.2),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
            Reserve Your Experience
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-6">
            Book Your Stay
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8" />
          <p className="text-ivory/70 text-lg mb-10 max-w-xl mx-auto">
            Begin your journey to an unforgettable experience. Our dedicated
            team is ready to curate your perfect stay.
          </p>

          {/* CTA Button */}
          <Button
            variant="hero"
            size="xl"
            className="mb-12"
            onClick={() => {
              // Link to external booking system
              window.open(
                "https://live.ipms247.com/booking/book-rooms-gobapeaks",
                "_blank"
              );
            }}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Make a Reservation
          </Button>

          {/* Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center gap-8 pt-8 border-t border-ivory/10">
            <a
              href="tel:+1234567890"
              className="flex items-center justify-center gap-3 text-ivory/70 hover:text-gold transition-colors duration-300"
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm tracking-wider">+255699427236</span>
            </a>
            <a
              href="mailto:reservations@GOBA PEAKS.com"
              className="flex items-center justify-center gap-3 text-ivory/70 hover:text-gold transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              <span className="text-sm tracking-wider">whistlingwoods</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
