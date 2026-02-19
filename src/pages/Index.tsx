import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GallerySection from "@/components/GallerySection";
import AboutUsSection from "@/components/AboutUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import FloatingWhatsap from "@/components/FloatingWhatsap";


/**
 * Main landing page for Aurum Hotel
 * Home page with hero, testimonials, location, booking, and footer
 */
const Index = () => {
  return (
    <div className="s">
      {/* Fixed Header with Navigation */}
      <Header />

      {/* Hero Section with Full-width Background */}
      <HeroSection />

      {/* Gallery Section - Hotel Images */}
      <GallerySection />

      {/* Testimonials Section - Guest Reviews */}
      <TestimonialsSection />

      {/* Location Section - Map & Attractions */}
      <LocationSection />

      {/* Book Now CTA Section */}
     

      {/* Footer with Contact Info */}
      <Footer />

      {/* WhatsApp Floating Button */}
      <FloatingWhatsap />

    </div>
  );
};

export default Index;
