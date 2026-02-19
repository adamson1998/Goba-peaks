import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const FloatingWhatsap = () => {
  const phoneNumber = "+255759007189";
  const message = "Hello! I'm interested in booking a room at Goba Peaks.";
  const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;

  return (
    <motion.div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
    >
      {/* Pulse animation ring - behind the button */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-green-500 z-0"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 0, 0.7],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-colors duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>
    </motion.div>
  );
};

export default FloatingWhatsap;
