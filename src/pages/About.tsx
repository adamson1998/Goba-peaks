import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutUsSection from "@/components/AboutUsSection";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        <AboutUsSection />
      </main>

      <Footer />
    </div>
  );
};

export default About;
