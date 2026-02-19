import { useEffect, useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  quote: string;
  stayType: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Alex Andipatin",
    rating: 5,
    quote: "Superbly friendly staff, bright and vibrant atmosphere, tasty food and excellently priced. Always great to see establishments that are able to reinvent themselves while maintaining that quality and service are the cornerstones. Can't wait to go back!",
    stayType: "studio",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Adam Johnson",
    rating: 5,
    quote: "An absolutely breathtaking experience. The attention to detail, from the personalized welcome to the impeccable room service, exceeded all expectations. The ocean view from our suite was simply magical.",
    stayType: "One Bed with Bathtub",
    date: "3 days ago",
  },
  {
    id: 3,
    name: "James & Emily Jackson",
    rating: 5,
    quote: "We celebrated our anniversary here and it was pure perfection. The staff arranged a private dinner by the infinity pool with live music. Truly unforgettable memories that will last a lifetime.",
    stayType: "One Bed without Bathtub",
    date: "1 Month ago",
  },
  {
    id: 4,
    name: "Marco Rossi",
    rating: 5,
    quote: "As someone who travels extensively for business, Aurum Hotel has set the new standard for luxury hospitality. The spa treatments were exceptional, and the concierge service is world-class.",
    stayType: "Studio",
    date: "1 day ago",
  },
  {
    id: 5,
    name: "Sofia Andersson",
    rating: 5,
    quote: "The architectural beauty of this hotel is matched only by the warmth of its staff. Every meal at the restaurant was a culinary journey. Already planning our return visit.",
    stayType: "One Bed with Bathtub",
    date: "3 weeks ago",
  },
  {
    id: 6,
    name: "Thomas Chen",
    rating: 5,
    quote: "Exceptional service from start to finish. The staff anticipated our every need, and the amenities were top-notch. The executive lounge access was particularly impressive with gourmet snacks and premium beverages.",
    stayType: "One Bed without Bathtub",
    date: "5 days ago",
  },
  {
    id: 7,
    name: "Olivia Martinez",
    rating: 5,
    quote: "Traveling with children can be challenging, but the family-friendly amenities and thoughtful touches made our stay seamless. The kids' club was fantastic, and the interconnecting rooms were perfect for our family.",
    stayType: "Studio",
    date: "2 weeks ago",
  },
  {
    id: 8,
    name: "Benjamin Wright",
    rating: 5,
    quote: "The business center facilities were excellent for my meetings, and the high-speed internet was reliable throughout my stay. The soundproof rooms allowed for perfect concentration when needed.",
    stayType: "One Bed with Bathtub",
    date: "1 week ago",
  },
  {
    id: 9,
    name: "Isabella Rossi",
    rating: 5,
    quote: "The wellness retreat package was exactly what I needed. From morning yoga sessions to personalized spa treatments, every detail contributed to a truly rejuvenating experience.",
    stayType: "One Bed without Bathtub",
    date: "3 days ago",
  },
  {
    id: 10,
    name: "Michael Brown",
    rating: 5,
    quote: "As a frequent traveler, I've stayed at many luxury hotels, but Aurum stands out for its consistency and attention to detail. The loyalty program benefits are genuinely valuable.",
    stayType: "Studio",
    date: "4 weeks ago",
  },
  {
    id: 11,
    name: "Sarah Wilson",
    rating: 5,
    quote: "The wedding venue and services were beyond our dreams. The wedding planner assigned to us was a true professional who made sure every detail was perfect for our special day.",
    stayType: "One Bed with Bathtub",
    date: "2 months ago",
  },
  {
    id: 12,
    name: "David Kim",
    rating: 5,
    quote: "The culinary experience alone is worth the visit. From the breakfast buffet to the fine dining restaurant, every meal was exceptional. The sommelier's wine pairings were spot on.",
    stayType: "One Bed without Bathtub",
    date: "6 days ago",
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`w-4 h-4 ${
            index < rating
              ? "fill-gold text-gold"
              : "fill-transparent text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ 
  value, 
  duration = 2000,
  decimals = 0,
  suffix = "",
  prefix = ""
}: { 
  value: number; 
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(counterRef, { once: false, margin: "-100px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView) {
      hasAnimated.current = false;
      setCount(0);
      
      const startTime = Date.now();
      const endValue = value;

      const updateCounter = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        
        // Easing function for smooth luxury feel
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = easeOutQuart * endValue;
        
        setCount(currentValue);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          setCount(endValue);
          hasAnimated.current = true;
        }
      };

      requestAnimationFrame(updateCounter);
    } else {
      // Reset when out of view
      if (hasAnimated.current) {
        setCount(0);
        hasAnimated.current = false;
      }
    }
  }, [isInView, value, duration]);

  const displayValue = decimals > 0 
    ? count.toFixed(decimals) 
    : Math.floor(count).toLocaleString();

  return (
    <div ref={counterRef}>
      <span className="font-serif text-4xl md:text-5xl font-bold text-amber-600 tracking-tight">
        {prefix}{displayValue}{suffix}
      </span>
    </div>
  );
};

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoRotate = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    intervalRef.current = setInterval(() => {
      if (!isPaused) {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }
    }, 4000);
  };

  useEffect(() => {
    startAutoRotate();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoRotate();
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoRotate();
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoRotate();
  };

  const currentTestimonialData = testimonials[currentTestimonial];

  return (
    <section
      id="testimonials"
      className="py-24 bg-cream relative overflow-hidden"
    >
      {/* Decorative elements */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/2 translate-y-1/2"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
            Guest Experiences
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            What Our Guests Say
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover why discerning travelers choose Aurum Hotel for their most memorable stays.
          </p>
        </div>

        {/* Testimonial Display */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
            {/* Left decorative quote */}
            <motion.div
              className="absolute -left-8 top-1/2 -translate-y-1/2 z-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 0.1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Quote className="w-32 h-32 text-gold/20" strokeWidth={0.5} />
            </motion.div>

            {/* Right decorative quote */}
            <motion.div
              className="absolute -right-8 top-1/2 -translate-y-1/2 z-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 0.1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Quote className="w-32 h-32 text-gold/20 rotate-180" strokeWidth={0.5} />
            </motion.div>

            {/* Animated Testimonial Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonialData.id}
                className="relative z-10 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {/* Stars */}
                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring" }}
                >
                  <StarRating rating={currentTestimonialData.rating} />
                </motion.div>

                {/* Quote */}
                <motion.blockquote
                  className="text-foreground text-xl md:text-2xl leading-relaxed mb-8 font-serif italic max-w-3xl mx-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  "{currentTestimonialData.quote}"
                </motion.blockquote>

                {/* Guest Info */}
                <motion.div
                  className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="text-center md:text-left mb-4 md:mb-0">
                    <motion.p 
                      className="font-bold text-foreground text-xl"
                      initial={{ x: -20 }}
                      animate={{ x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {currentTestimonialData.name}
                    </motion.p>
                    <motion.p 
                      className="text-sm text-muted-foreground"
                      initial={{ x: -20 }}
                      animate={{ x: 0 }}
                      transition={{ delay: 0.45 }}
                    >
                      {currentTestimonialData.stayType}
                    </motion.p>
                  </div>
                  <motion.div 
                    className="text-center md:text-right"
                    initial={{ x: 20 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <p className="text-xs text-gold font-medium">{currentTestimonialData.date}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" strokeWidth={2} />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-foreground" strokeWidth={2} />
            </button>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className="w-3 h-3 rounded-full transition-all duration-300 focus:outline-none"
                aria-label={`Go to testimonial ${index + 1}`}
              >
                <motion.div
                  className={`w-full h-full rounded-full ${
                    index === currentTestimonial ? 'bg-gold' : 'bg-gray-300'
                  }`}
                  animate={{
                    scale: index === currentTestimonial ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Trust Indicators with Animated Counters */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl py-8 px-6 max-w-6xl mx-auto border border-amber-100">
          <div className="flex flex-col sm:flex-row items-center justify-around gap-8">
            {/* Average Rating */}
            <motion.div 
              className="text-center flex-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <AnimatedCounter value={4.5} decimals={1} duration={2000} />
              <div className="flex justify-center my-2">
                <StarRating rating={5} />
              </div>
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Average Rating
              </p>
            </motion.div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-amber-200 to-transparent" />

            {/* Happy Guests */}
            <motion.div 
              className="text-center flex-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <AnimatedCounter value={250} suffix="+" duration={2500} />
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mt-2">
                Happy Guests
              </p>
            </motion.div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-amber-200 to-transparent" />

            {/* Satisfaction */}
            <motion.div 
              className="text-center flex-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <AnimatedCounter value={98} suffix="%" duration={2200} />
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mt-2">
                Satisfaction
              </p>
            </motion.div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-amber-200 to-transparent" />

            {/* Countries */}
        
          </div>
        </div>

        {/* Properties We Manage Section - Updated with simpler style from first code */}
        <div className="mt-24 -mx-6 px-6 py-16 bg-slate-50 relative overflow-hidden">
          {/* Decorative Elements */}
          <motion.div 
            className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full translate-x-1/3 -translate-y-1/3" 
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} 
          />
          <motion.div 
            className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full -translate-x-1/3 translate-y-1/3" 
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} 
          />

          <div className="relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground text-center mb-8">
              Properties We Manage
            </h2>
            <div className="text-center mb-12">
              <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3 rounded-full font-medium tracking-wider uppercase text-sm transition-all duration-300 hover:shadow-lg hover:scale-105">
                EXPLORE OUR PROPERTIES
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
              <PropertyCard name="Unreal Homes" location="DAR ES SALAAM" href="http://unrealhomes.whistlingwoods.co.tz/" />
              <PropertyCard name="Staycation Villas" location="DODOMA" href="http://staycationvilla.whistlingwoods.co.tz/" />
              <PropertyCard name="Maison Luxe" location="DODOMA" href="http://maisonluxe.whistlingwoods.co.tz/" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper PropertyCard Component - Using the simpler style from first code
const PropertyCard = ({
  name,
  location,
  href,
}: {
  name: string;
  location: string;
  href: string;
}) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-center group cursor-pointer block p-4 rounded-lg hover:bg-white/80 transition-all duration-300 relative overflow-hidden"
    whileHover={{ y: -8, scale: 1.02 }}
    transition={{ duration: 0.3 }}
  >
    <motion.div
      className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-all duration-300"
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.4 }}
    />
    <div className="relative z-10">
      <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-2 group-hover:text-gold transition-colors duration-300">{name}</h3>
      <p className="text-xs text-muted-foreground tracking-wider uppercase">{location}</p>
      <div className="mt-2 w-12 h-0.5 bg-gold mx-auto scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </div>
  </motion.a>
);

export default TestimonialsSection;