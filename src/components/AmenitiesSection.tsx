import { useRef, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import back1 from "@/assets/back1.jpeg";
import roomSuite from "@/assets/AD4I8315 (1).jpg";
import back2 from "@/assets/ro5.jpg";
import roomStandard from "@/assets/AD4I8460.jpg";
import b1 from "@/assets/AD4I8481 (1).jpg";
import b2 from "@/assets/AD4I8486.jpg";
import b3 from "@/assets/AD4I8499.jpg";
import b4 from "@/assets/AD4I8509.jpg";
import gm4 from "@/assets/b1.jpg";
import gm5 from "@/assets/AD4I8595.jpg";
import gm6 from "@/assets/AD4I8602.jpg";
import gm7 from "@/assets/AD4I8599.jpg";

const galleryImages = [
  back1,
  roomSuite,
  back2,
  roomStandard,
  b1,
  b2,
  b3,
  b4,
  gm4,
  gm5,
  gm6,
  gm7,
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-100px" });

  const openModal = (image: string, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (selectedIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
    setSelectedIndex(nextIndex);
  };

  const prevImage = () => {
    const prevIndex = selectedIndex === 0 ? galleryImages.length - 1 : selectedIndex - 1;
    setSelectedImage(galleryImages[prevIndex]);
    setSelectedIndex(prevIndex);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const getItemVariants = (index: number): Variants => {
    // Create different entrance effects for each image
    const effects = [
      // Effect 1: Slide from left with rotation
      { x: -100, y: -50, rotate: -15, scale: 0.8 },
      // Effect 2: Slide from right with rotation
      { x: 100, y: -50, rotate: 15, scale: 0.8 },
      // Effect 3: Slide from top
      { x: 0, y: -100, rotate: 0, scale: 0.7 },
      // Effect 4: Slide from bottom
      { x: 0, y: 100, rotate: 0, scale: 0.9 },
      // Effect 5: Scale and fade from center
      { x: 0, y: 0, rotate: 0, scale: 0.5 },
      // Effect 6: Diagonal slide
      { x: -80, y: -80, rotate: -10, scale: 0.85 },
      // Effect 7: Diagonal slide opposite
      { x: 80, y: 80, rotate: 10, scale: 0.85 },
    ];

    const effectIndex = index % effects.length;
    const effect = effects[effectIndex];

    return {
      hidden: {
        opacity: 0,
        x: effect.x,
        y: effect.y,
        rotate: effect.rotate,
        scale: effect.scale,
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        transition: {
          type: "spring" as const,
          stiffness: 100,
          damping: 15,
          duration: 0.8,
        },
      },
    };
  };

  return (
    <section id="gallery" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.p
            className="text-gold text-sm tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Our Gallery
          </motion.p>
          <motion.h2
            className="font-serif text-4xl md:text-5xl text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Experience Luxury
          </motion.h2>
          <motion.div
            className="w-24 h-0.5 bg-gold mx-auto mb-6"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Discover the elegance and sophistication of Goba Peaks Luxury Apartment through our curated collection of stunning imagery.
          </motion.p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden cursor-pointer aspect-square"
              style={{
                borderRadius: '16px 0 16px 0', // top-left and bottom-right rounded, top-right and bottom-left square
              }}
              variants={getItemVariants(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal(image, index)}
            >
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div
            className="relative max-w-4xl max-h-screen p-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Gallery image"
              className="max-w-full max-h-full object-contain"
            />

            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-3 hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-3 hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {selectedIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
