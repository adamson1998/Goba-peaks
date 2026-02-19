import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, animate } from "framer-motion";

import heroImage from "@/assets/jj.jpg";
import roomDeluxe from "@/assets/AD4I8481.jpg";
import roomSuite from "@/assets/AD4I8584.jpg";

const heroImages = [heroImage, roomDeluxe, roomSuite];

// Luxury color palette with transitions
const colorPalettes = [
  {
    primary: "#FFD700", // Bright Gold
    secondary: "#FFFFFF", // Pure White
    accent: "#000000", // Black
    highlight: "#FFF8DC", // Cornsilk
    gradient: "from-[#FFD700] via-[#FFEC8B] to-[#FFD700]"
  },
  {
    primary: "#FFC107", // Amber Gold
    secondary: "#FFFFFF",
    accent: "#000000",
    highlight: "#FFE57F",
    gradient: "from-[#FFC107] via-[#FFE082] to-[#FFC107]"
  },
  {
    primary: "#FFB300", // Vivid Gold
    secondary: "#FFFFFF",
    accent: "#000000",
    highlight: "#FFE0B2",
    gradient: "from-[#FFB300] via-[#FFD54F] to-[#FFB300]"
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentColors, setCurrentColors] = useState(colorPalettes[0]);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, -80]);
  const navigate = useNavigate();
  const colorsRef = useRef(currentColors);

  // Animate color transitions
  useEffect(() => {
    const newColors = colorPalettes[currentSlide];
    const oldColors = colorsRef.current;
    
    Object.keys(newColors).forEach(key => {
      if (key !== 'gradient') {
        animate(oldColors[key], newColors[key], {
          duration: 1.5,
          ease: "easeInOut",
          onUpdate: (latest) => {
            colorsRef.current = { ...colorsRef.current, [key]: latest };
            setCurrentColors(colorsRef.current);
          }
        });
      }
    });
    
    colorsRef.current = newColors;
  }, [currentSlide]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 800);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Dynamic styles based on current colors
  const dynamicStyles = {
    primaryColor: currentColors.primary,
    secondaryColor: currentColors.secondary,
    accentColor: currentColors.accent,
    highlightColor: currentColors.highlight,
    gradientClass: currentColors.gradient
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden pt-16 sm:pt-20 transition-colors duration-1500"
      style={{
        '--primary-color': dynamicStyles.primaryColor,
        '--secondary-color': dynamicStyles.secondaryColor,
        '--accent-color': dynamicStyles.accentColor,
        '--highlight-color': dynamicStyles.highlightColor,
      } as React.CSSProperties}
    >

      {/* ANIMATED SHIMMER OVERLAY - Increased and brighter */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Multiple shimmer layers */}
        <motion.div 
          className="absolute inset-0 opacity-30 mix-blend-screen"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${dynamicStyles.primaryColor}80 0%, transparent 70%),
                        radial-gradient(circle at 70% 70%, ${dynamicStyles.highlightColor}60 0%, transparent 70%)`,
          }}
          animate={{
            background: [
              `radial-gradient(circle at 30% 30%, ${dynamicStyles.primaryColor}80 0%, transparent 70%),
               radial-gradient(circle at 70% 70%, ${dynamicStyles.highlightColor}60 0%, transparent 70%)`,
              `radial-gradient(circle at 70% 30%, ${dynamicStyles.highlightColor}80 0%, transparent 70%),
               radial-gradient(circle at 30% 70%, ${dynamicStyles.primaryColor}60 0%, transparent 70%)`,
              `radial-gradient(circle at 30% 30%, ${dynamicStyles.primaryColor}80 0%, transparent 70%),
               radial-gradient(circle at 70% 70%, ${dynamicStyles.highlightColor}60 0%, transparent 70%)`,
            ]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Additional shimmer layer */}
        <motion.div 
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background: `linear-gradient(45deg, transparent 30%, ${dynamicStyles.highlightColor}50, transparent 70%)`,
          }}
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Moving light beams */}
        <motion.div 
          className="absolute inset-0 opacity-20 mix-blend-screen"
          style={{
            background: `linear-gradient(90deg, transparent, ${dynamicStyles.primaryColor}40, transparent)`,
          }}
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* PERSISTENT BACKGROUND CONTAINER */}
      <div 
        className="absolute inset-0"
        style={{ y: parallaxY }}
      >
        {/* ALL IMAGES STACKED - Only opacity changes */}
        {heroImages.map((image, index) => (
          <motion.div
            key={image}
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${image})`,
            }}
            initial={{ 
              scale: index === 0 ? 1.03 : 1.15,
              opacity: index === 0 ? 1 : 0 
            }}
            animate={{ 
              scale: index === currentSlide && !isTransitioning ? 1.03 : 1,
              opacity: index === currentSlide ? 1 : 0
            }}
            transition={{ 
              duration: index === currentSlide ? 6 : 1.5,
              ease: "easeOut",
              opacity: { duration: 0.8, ease: "easeInOut" }
            }}
          />
        ))}
        
        {/* LIGHT OVERLAY (reduced darkness) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30" />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(45deg, ${dynamicStyles.primaryColor}05 0%, transparent 100%)`
        }} />
      </div>

      {/* INCREASED ANIMATED PARTICLES/SPARKLES */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              backgroundColor: dynamicStyles.highlightColor,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              filter: 'blur(0.5px)',
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.sin(i) * 100, 0],
              opacity: [0, 0.9, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroImages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentSlide(index);
                setIsTransitioning(false);
              }, 100);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8"
                : "hover:scale-110"
            }`}
            style={{
              backgroundColor: index === currentSlide 
                ? dynamicStyles.primaryColor 
                : `${dynamicStyles.secondaryColor}`,
              boxShadow: index === currentSlide 
                ? `0 0 30px ${dynamicStyles.primaryColor}, 0 0 60px ${dynamicStyles.primaryColor}80` 
                : `0 0 10px ${dynamicStyles.secondaryColor}50`
            }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* CONTENT - Removed dark backgrounds */}
      <div className="relative z-10 flex items-center justify-center min-h-screen text-center px-4 sm:px-6">
        <div className="max-w-4xl mx-auto w-full">
          {/* SUBTITLE - NO ANIMATION */}
          <p 
            className="text-xs sm:text-sm md:text-base uppercase mb-4 sm:mb-6 font-bold"
            style={{
              color: dynamicStyles.primaryColor,
              textShadow: `0 0 20px ${dynamicStyles.primaryColor}80`,
              letterSpacing: '0.4em',
            }}
          >
            Experience Luxury Redefined
          </p>

          {/* MAIN HEADING - WITH ANIMATION */}
          <h1 className="font-serif text-xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-4 sm:mb-6">
            <motion.span 
              className="block"
              style={{
                color: dynamicStyles.secondaryColor,
              }}
              animate={{
                textShadow: [
                  `0 2px 10px rgba(0,0,0,0.5), 0 0 20px ${dynamicStyles.primaryColor}40`,
                  `0 2px 15px rgba(0,0,0,0.6), 0 0 30px ${dynamicStyles.primaryColor}60`,
                  `0 2px 10px rgba(0,0,0,0.5), 0 0 20px ${dynamicStyles.primaryColor}40`,
                ],
                letterSpacing: ['0.05em', '0.1em', '0.05em'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Welcome to
            </motion.span>
            <br />
            <motion.span 
              style={{
                color: dynamicStyles.secondaryColor, // Changed to white color
                textShadow: `0 0 15px ${dynamicStyles.secondaryColor}60, 0 2px 10px rgba(0,0,0,0.5)`,
              }}
              animate={{ 
                textShadow: [
                  `0 0 15px ${dynamicStyles.secondaryColor}60, 0 2px 10px rgba(0,0,0,0.5)`,
                  `0 0 25px ${dynamicStyles.secondaryColor}80, 0 2px 15px rgba(0,0,0,0.6)`,
                  `0 0 15px ${dynamicStyles.secondaryColor}60, 0 2px 10px rgba(0,0,0,0.5)`,
                ],
                letterSpacing: ['0.02em', '0.05em', '0.02em'],
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
              }}
            >
              Goba Peaks Luxury Apartment
            </motion.span>
          </h1>

          {/* DESCRIPTION - White color */}
          <motion.div 
            className="relative max-w-2xl mx-auto mb-6 sm:mb-10"
            animate={{
              y: [0, -3, 0],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <p 
              className="text-sm sm:text-base md:text-lg lg:text-xl font-medium leading-relaxed px-4 py-2"
              style={{
                color: dynamicStyles.secondaryColor, // White color
                textShadow: `0 2px 8px rgba(0,0,0,0.7), 0 0 20px rgba(255,255,255,0.2)`,
              }}
            >
              Where timeless elegance meets modern comfort. Discover an
              unforgettable sanctuary of luxury and tranquility.
            </p>
          </motion.div>

          {/* BUTTONS WITH REDUCED COLORS */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            {/* Book Your Stay - REDUCED COLORS */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              {/* Reduced glow effect */}
              <div 
                className="absolute -inset-1 rounded-lg blur-md opacity-40"
                style={{
                  background: `linear-gradient(45deg, ${dynamicStyles.primaryColor}40, ${dynamicStyles.highlightColor}30, ${dynamicStyles.primaryColor}40)`,
                }}
              />
              
              <Button
                variant="hero"
                size="lg"
                onClick={() => navigate("/booking")}
                className="w-full sm:w-auto text-xs sm:text-sm px-8 sm:px-12 py-7 font-bold relative overflow-hidden group"
                style={{
                  backgroundColor: `rgba(255, 215, 0, 0.3)`, // Reduced opacity gold
                  color: dynamicStyles.secondaryColor, // White text
                  border: `1px solid ${dynamicStyles.primaryColor}60`,
                }}
              >
                <span className="relative z-10">Book Your Stay</span>
                
                {/* Subtle shimmer layer */}
                <motion.div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `linear-gradient(90deg, transparent 20%, ${dynamicStyles.highlightColor}50, transparent 80%)`,
                  }}
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "200%" }}
                  transition={{ duration: 1 }}
                />
              </Button>
            </motion.div>

            {/* Explore Rooms */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              {/* Outline button glow */}
              <div 
                className="absolute -inset-1 rounded-lg blur opacity-30"
                style={{
                  background: `linear-gradient(45deg, ${dynamicStyles.primaryColor}40, transparent, ${dynamicStyles.primaryColor}40)`,
                }}
              />
              
              <Button
                variant="hero-outline"
                size="lg"
                onClick={() => navigate("/accommodation")}
                className="w-full sm:w-auto text-xs sm:text-sm px-8 sm:px-12 py-7 font-bold relative overflow-hidden group"
                style={{
                  borderWidth: '2px',
                  borderColor: dynamicStyles.primaryColor,
                  color: dynamicStyles.secondaryColor,
                  backgroundColor: 'rgba(0,0,0,0.05)',
                }}
              >
                <span className="relative z-10">Explore Rooms</span>
                
                {/* Inner glow effect */}
                <motion.div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at center, 'rgba(34,197,94,0.15)',)`,
                  }}
                />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ENHANCED SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
        onClick={() =>
          window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
          })
        }
        animate={{
          y: [0, 15, 0],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div 
          className="w-12 h-20 rounded-full flex justify-center pt-6 relative"
          style={{
            border: `2px solid ${dynamicStyles.primaryColor}80`,
            background: `radial-gradient(circle, ${dynamicStyles.primaryColor}20, transparent 70%)`,
          }}
        >
          {/* Scroll indicator glow */}
          <div 
            className="absolute inset-0 rounded-full blur-md"
            style={{
              background: `${dynamicStyles.primaryColor}40`,
            }}
          />
          
          <motion.div 
            className="w-2 h-8 rounded-full relative z-10"
            style={{ backgroundColor: dynamicStyles.primaryColor }}
            animate={{
              height: ["24px", "12px", "24px"],
              y: [0, 8, 0],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* STRONG BORDER GLOW EFFECT */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          boxShadow: `inset 0 0 150px ${dynamicStyles.primaryColor}30, 
                     inset 0 0 100px ${dynamicStyles.highlightColor}20`,
        }}
        animate={{
          boxShadow: [
            `inset 0 0 150px ${dynamicStyles.primaryColor}30, inset 0 0 100px ${dynamicStyles.highlightColor}20`,
            `inset 0 0 200px ${dynamicStyles.primaryColor}40, inset 0 0 150px ${dynamicStyles.highlightColor}30`,
            `inset 0 0 150px ${dynamicStyles.primaryColor}30, inset 0 0 100px ${dynamicStyles.highlightColor}20`,
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* FLOATING SHIMMER ELEMENTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`shimmer-${i}`}
            className="absolute rounded-lg"
            style={{
              background: `linear-gradient(45deg, ${dynamicStyles.primaryColor}30, ${dynamicStyles.highlightColor}20, ${dynamicStyles.primaryColor}30)`,
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              filter: 'blur(40px)',
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;