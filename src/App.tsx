import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Accommodation from "./pages/Accommodation";
import Amenities from "./pages/Amenities";
import Booking from "./pages/Booking";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import FloatingWhatsap from "./components/FloatingWhatsap";
import FullPageLoader from "./components/FullPageLoader";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <FullPageLoader />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        {/* Floating WhatsApp Button - appears on all pages */}
        <FloatingWhatsap />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
