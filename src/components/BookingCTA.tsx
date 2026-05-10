import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export const BookingCTA = () => {
  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="bg-primary text-black flex items-center space-x-3 px-8 py-5 rounded-full font-black shadow-[0_0_30px_rgba(0,255,255,0.4)] transition-shadow hover:shadow-[0_0_50px_rgba(0,255,255,0.6)]"
      >
        <Calendar className="w-6 h-6" />
        <span className="text-lg">BOOK NOW</span>
      </motion.button>
    </div>
  );
};
