import { motion } from 'framer-motion';
import { LucideInstagram, MessageCircle, BookOpen } from 'lucide-react';
import { SNS_LINKS } from '../data/mockData';

export const SNSButtons = () => {
  return (
    <div className="fixed bottom-32 right-10 z-[100] flex flex-col space-y-4">
      <motion.a
        href={SNS_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -5 }}
        className="w-12 h-12 bg-zinc-900 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-500 transition-all border border-zinc-800"
      >
        <LucideInstagram className="w-5 h-5" />
      </motion.a>
      
      <motion.a
        href={SNS_LINKS.kakao}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -5 }}
        className="w-12 h-12 bg-zinc-900 text-[#FEE500] rounded-full flex items-center justify-center shadow-lg hover:bg-[#FEE500] hover:text-black transition-all border border-zinc-800"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </motion.a>

      <motion.a
        href={SNS_LINKS.blog}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -5 }}
        className="w-12 h-12 bg-zinc-900 text-[#2DB400] rounded-full flex items-center justify-center shadow-lg hover:bg-[#2DB400] hover:text-white transition-all border border-zinc-800"
      >
        <BookOpen className="w-5 h-5" />
      </motion.a>
    </div>
  );
};
