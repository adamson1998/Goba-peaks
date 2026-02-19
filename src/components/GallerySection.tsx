import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import {
  Wifi,
  Shield,
  UtensilsCrossed,
  Car,
  Clock,
  Dumbbell,
  Sparkles,
  Coffee,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import roomSuite from "@/assets/AD4I8315 (1).jpg";
import roomDeluxe from "@/assets/back2.jpg";
import roomStandard from "@/assets/AD4I8481 (1).jpg";



interface RoomCardProps {
  room: Room;
  index: number;
}

interface Room {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

interface Amenity {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const rooms: Room[] = [
  {
    id: 1,
    name: "One Bedroom with Bathtub",
    description:
      "A comfortable one-bedroom apartment featuring a living room, kitchen, dining area, and a master bedroom with a private bathroom and bathtub.",
    image: roomSuite,
    features: ["Ocean View", "King Bed", "Butler Service", "Private Balcony"],
  },
  {
    id: 2,
    name: "One Bedroom without Bathub",
    description:
      "A well-appointed one-bedroom apartment featuring a living room, kitchen, dining area, and a master bedroom with a private bathroom, without a bathtub.",
    image: roomDeluxe,
    features: ["City View", "King Bed", "Mini Bar", "Workspace"],
  },
  {
    id: 3,
    name: "Studio Apartment",
    description:
      "A modern studio apartment featuring an open-plan bedroom and a kitchen only.",
    image: roomSuite,
    features: ["Ocean View", "King Bed", "Butler Service", "Private Balcony"],
  },
  {
    id: 4,
    name: "Studio Apartment",
    description:
      "A modern studio apartment featuring an open-plan bedroom and a kitchen only",
    image: roomStandard,
    features: ["Garden View", "Queen Bed", "Smart TV", "Rain Shower"],
  },
];

const amenities: Amenity[] = [
  {
    icon: <Wifi className="w-12 h-12" strokeWidth={1.5} />,
    title: "Wi-Fi",
    description: "Available throughout the hotel.",
  },
  {
    icon: <Shield className="w-12 h-12" strokeWidth={1.5} />,
    title: "24/7 Security",
    description: "Secure premises with round-the-clock security and controlled access.",
  },
  {
    icon: <UtensilsCrossed className="w-12 h-12" strokeWidth={1.5} />,
    title: "Backup generator",
    description: "Reliable backup power during outages.",
  },
  {
    icon: <Car className="w-12 h-12" strokeWidth={1.5} />,
    title: "Parking",
    description: "Limited off-street parking for guests.",
  },
 {
  icon: <Clock className="w-12 h-12" strokeWidth={1.5} />,
  title: "Fully Equipped Kitchen",
  description: "Modern kitchen with essential appliances."
},
  {
    icon: <Dumbbell className="w-12 h-12" strokeWidth={1.5} />,
    title: "Fitness Center",
    description: "State-of-the-art gym with personal trainers.",
  },
  {
    icon: <Sparkles className="w-12 h-12" strokeWidth={1.5} />,
    title: "Accessible facilities",
    description: "For persons with limited mobility.",
  },

];

const RoomCard = ({ room, index }: RoomCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { margin: "-100px" });

  const isSuite = room.name.toLowerCase().includes("suite");

  return (
    <motion.div
      ref={cardRef}
      className="room-card group cursor-pointer"
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 50, scale: 0.95 }
      }
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <motion.div
        className="relative overflow-hidden"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7 }}
      >
        <motion.img
          src={room.image}
          alt={room.name}
          className="room-card-image transform transition-transform duration-700 group-hover:scale-110 w-full h-64 object-cover"
          initial={{ scale: 1.1 }}
          animate={isInView ? { scale: 1 } : { scale: 1.1 }}
          transition={{ duration: 0.8, delay: index * 0.15 + 0.2 }}
        />

        {/* Hover overlay with description */}
        <motion.div
          className="absolute top-1/4 inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-transparent backdrop-blur-md flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-center text-ivory text-sm leading-relaxed max-w-xs font-medium">
            {room.description}
          </p>
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div
        className="p-6 pb-8 text-center relative overflow-visible"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
      >
        <h3 className="font-heading text-lg md:text-xl tracking-[0.15em] text-foreground mb-4 uppercase">
          {room.name}
        </h3>

        <motion.a
          className="view-room-btn bg-transparent border border-gold text-gold hover:bg-gold hover:text-white px-6 py-2 text-sm tracking-wider uppercase transition-all duration-300 inline-block"
          href="https://live.ipms247.com/booking/book-rooms-gobapeaks"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View Room
        </motion.a>

        {/* Suite badge */}
        {isSuite && (
          <motion.div
            className="suite-badge"
            initial={{ scale: 0, rotate: -180 }}
            animate={
              isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }
            }
            transition={{
              type: "spring",
              delay: index * 0.15 + 0.6,
              stiffness: 200,
            }}
          >
            SUITE
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

const AccommodationSection = () => {
  return (
    <section id="accommodation" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
            DISCOVER YOUR NEXT DESTINATION
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Stay in Style
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each of our elegantly appointed rooms offers a unique
            blend of comfort, sophistication, and breathtaking views.
          </p>
        </div>

        {/* Room Cards Carousel - Single Row */}
        <div className="relative max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
                stopOnInteraction: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {rooms.map((room, index) => (
                <CarouselItem
                  key={`row1-${room.id}`}
                  className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <RoomCard room={room} index={index} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12" />
            <CarouselNext className="hidden md:flex -right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

const AmenitiesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const amenitiesContainerRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isViewAllHovered, setIsViewAllHovered] = useState(false);
  const [isContainerHovered, setIsContainerHovered] = useState(false);

  const checkScrollButtons = () => {
    const container = amenitiesContainerRef.current;
    if (container) {
      const hasHorizontalScrollbar = container.scrollWidth > container.clientWidth;
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        hasHorizontalScrollbar && 
        container.scrollLeft < (container.scrollWidth - container.clientWidth - 1)
      );
    }
  };

  const scrollLeft = () => {
    const container = amenitiesContainerRef.current;
    if (container) {
      container.scrollBy({ left: -400, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const scrollRight = () => {
    const container = amenitiesContainerRef.current;
    if (container) {
      container.scrollBy({ left: 400, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  useEffect(() => {
    const container = amenitiesContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollButtons);
      window.addEventListener('resize', checkScrollButtons);
      checkScrollButtons();
      
      return () => {
        container.removeEventListener('scroll', checkScrollButtons);
        window.removeEventListener('resize', checkScrollButtons);
      };
    }
  }, []);

  return (
    <section id="amenities" ref={sectionRef} className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          {/* Updated Header Section - Centered with line in the middle */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-0.5 bg-gray-800"></div>
              <h2 className="text-2xl font-normal text-gray-800 tracking-wide uppercase mx-6">
                Services and Facilities
              </h2>
              <div className="w-16 h-0.5 bg-gray-800"></div>
            </div>
            
            <div className="flex justify-center">
              <motion.button 
                onClick={() => setShowAll(!showAll)}
                onMouseEnter={() => setIsViewAllHovered(true)}
                onMouseLeave={() => setIsViewAllHovered(false)}
                className="flex items-center gap-2 text-gray-800 transition-all duration-300 relative px-4 py-2"
                animate={{
                  scale: isViewAllHovered ? 1.05 : 1,
                  color: isViewAllHovered ? "#1e40af" : "#1f2937",
                }}
              >
                <span className="text-sm tracking-wide uppercase font-bold">
                  {showAll ? "Show Less" : "View All"}
                </span>
                <motion.span 
                  className="transition-all duration-300"
                  animate={{
                    rotate: isViewAllHovered ? 90 : 0,
                    scale: isViewAllHovered ? 1.2 : 1,
                    x: isViewAllHovered ? 5 : 0,
                  }}
                >
                  →
                </motion.span>
              </motion.button>
            </div>
          </div>

          {!showAll && (
            <div 
              className="relative"
              onMouseEnter={() => setIsContainerHovered(true)}
              onMouseLeave={() => setIsContainerHovered(false)}
            >
              {/* Scroll buttons container - Only shown on hover */}
              <motion.div 
                className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 z-20 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: isContainerHovered ? 1 : 0 
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-between items-center px-2">
                  {/* Left scroll button */}
                  <motion.button
                    onClick={scrollLeft}
                    className={`pointer-events-auto p-3 rounded-full shadow-lg transition-all duration-300 ${
                      canScrollLeft 
                        ? 'bg-gray-800 text-white hover:bg-gray-900 cursor-pointer' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-0'
                    }`}
                    whileHover={canScrollLeft ? { scale: 1.1 } : {}}
                    whileTap={canScrollLeft ? { scale: 0.9 } : {}}
                    animate={{
                      opacity: canScrollLeft && isContainerHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronLeft className="w-6 h-6 font-bold" strokeWidth={3} />
                  </motion.button>

                  {/* Right scroll button */}
                  <motion.button
                    onClick={scrollRight}
                    className={`pointer-events-auto p-3 rounded-full shadow-lg transition-all duration-300 ${
                      canScrollRight 
                        ? 'bg-gray-800 text-white hover:bg-gray-900 cursor-pointer' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-0'
                    }`}
                    whileHover={canScrollRight ? { scale: 1.1 } : {}}
                    whileTap={canScrollRight ? { scale: 0.9 } : {}}
                    animate={{
                      opacity: canScrollRight && isContainerHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-6 h-6 font-bold" strokeWidth={3} />
                  </motion.button>
                </div>
              </motion.div>

              {/* Amenities scrollable container */}
              <div 
                ref={amenitiesContainerRef}
                className="overflow-x-auto pb-4 scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex gap-12 min-w-max px-4">
                  {amenities.map((amenity, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center text-center w-52 flex-shrink-0 group"
                    >
                      <div className="mb-6 text-amber-700 transition-transform duration-300 group-hover:scale-110">
                        {amenity.icon}
                      </div>
                      <h3 className="text-lg font-normal text-gray-900 mb-3 tracking-wide">
                        {amenity.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {amenity.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 max-w-md mx-auto">
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-purple-900 rounded-full"></div>
                </div>
              </div>

              {/* Hide scrollbar for Webkit browsers */}
              <style >{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
            </div>
          )}

          {showAll && (
            <motion.div 
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                {amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="mb-6 text-amber-700 transition-transform duration-300 group-hover:scale-110">
                      {amenity.icon}
                    </div>
                    <h3 className="text-lg font-normal text-gray-900 mb-3 tracking-wide">
                      {amenity.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const CombinedSection = () => {
  return (
    <>
      <AccommodationSection />
      <AmenitiesSection />
    </>
  );
};

export default CombinedSection;