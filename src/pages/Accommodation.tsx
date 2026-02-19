import Header from "@/components/Header";
import AccommodationSection from "@/components/AccommodationSection";
import Footer from "@/components/Footer";

/**
 * Dedicated Accommodation page for Aurum Hotel
 */
const Accommodation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Spacer for fixed header */}
      <div className="pt-24" />
      
      <AccommodationSection />
      
      <Footer />
    </div>
  );
};

export default Accommodation;
