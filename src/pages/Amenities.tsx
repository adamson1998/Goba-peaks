import Header from "@/components/Header";
import AmenitiesSection from "@/components/AmenitiesSection";
import Footer from "@/components/Footer";

/**
 * Dedicated Amenities page for goba Hotel
 */
const Amenities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Spacer for fixed header */}
      <div className="pt-24" />
      
      <AmenitiesSection />
      
      <Footer />
    </div>
  );
};

export default Amenities;
