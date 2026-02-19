import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Dedicated Booking page for Aurum Hotel
 * Redirects users to external booking system (IPMS247)
 */
const Booking = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header with Navigation */}
      <Header />

      {/* Booking Redirect Section */}
      <section className="pt-32 pb-32 px-4 md:px-8 flex items-center justify-center">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Book Your Stay
          </h1>

          <p className="text-muted-foreground mb-8">
            You will be redirected to our secure booking partner to complete
            your reservation.
          </p>

          <a
            href="https://live.ipms247.com/booking/book-rooms-gobapeaks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 text-lg font-semibold rounded-xl bg-primary text-white hover:opacity-90 transition"
          >
            Proceed to Booking
          </a>
        </div>
      </section>

      {/* Footer with Contact Info */}
      <Footer />
    </div>
  );
};

export default Booking;
