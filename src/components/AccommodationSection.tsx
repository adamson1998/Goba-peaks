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
import roomSuite from "@/assets/AD4I8315 (1).jpg";
import roomDeluxe from "@/assets/back2.jpg";
import roomStandard from "@/assets/AD4I8481 (1).jpg";
import ad4i8509 from "@/assets/AD4I8509.jpg";
import ro5 from "@/assets/ro5.jpg";
import ro10 from "@/assets/ro10.jpg";
import ro4 from "@/assets/ro4.jpg";
import ro6 from "@/assets/ro6.jpg";
import ro8 from "@/assets/ro8.jpg";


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
            Luxury Accommodation
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Our Rooms & Suites
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each of our elegantly appointed rooms and suites offers a unique
            blend of comfort, sophistication, and breathtaking views.
          </p>
        </div>

        {/* Room Cards Carousels - Two Rows */}
        <div className="space-y-16">
          {/* First Row Carousel */}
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

          {/* Second Row Carousel */}
          <div className="relative max-w-5xl mx-auto">
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 5000,
                  stopOnInteraction: true,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {(() => {
                  const secondRowImages = [ad4i8509, ro5, ro10, ro4, ro6, ro8];
                  const secondRowRooms = secondRowImages.map((img, i) => {
                    const base = rooms[i % rooms.length];
                    return {
                      ...base,
                      id: base.id + 100 + i,
                      image: img,
                    };
                  });

                  return secondRowRooms.map((room, index) => (
                    <CarouselItem
                      key={`row2-${room.id}`}
                      className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3"
                    >
                      <div className="p-1">
                        <RoomCard room={room} index={index} />
                      </div>
                    </CarouselItem>
                  ));
                })()}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12" />
              <CarouselNext className="hidden md:flex -right-12" />
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccommodationSection;
