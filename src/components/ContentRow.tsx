import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useRef } from 'react';

interface CardProps {
  image: string;
  title: string;
  tag: string;
  onClick: () => void;
}

const StyleCard = ({ image, title, tag, onClick }: CardProps) => (
  <motion.div
    whileHover={{ 
      scale: 1.05, 
      zIndex: 50,
      transition: { duration: 0.3 }
    }}
    onClick={onClick}
    className="relative min-w-[200px] md:min-w-[280px] lg:min-w-[320px] aspect-[3/4] rounded-xl overflow-hidden cursor-pointer bg-zinc-900 group shadow-2xl flex-shrink-0"
  >
    <img 
      src={image} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
      <span className="text-[10px] md:text-xs text-primary font-black mb-1 uppercase tracking-widest bg-black/40 w-fit px-2 py-0.5 rounded">
        {tag}
      </span>
      <h3 className="text-white text-base md:text-lg font-black leading-tight">
        {title}
      </h3>
    </div>
  </motion.div>
);

export const ContentRow = ({ title, id, items, onCardClick }: { title: string, id: string, items: any[], onCardClick: (item: any) => void }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  return (
    <div id={id} className="mb-20 group/row relative scroll-mt-24">
      <div className="flex items-center px-6 md:px-24 mb-6 group cursor-pointer w-fit">
        <h2 className="text-2xl md:text-3xl font-black text-zinc-100 transition-colors group-hover:text-primary">
          {title}
        </h2>
        <ChevronRight className="w-8 h-8 ml-2 opacity-0 group-hover:opacity-100 transition-all text-primary -translate-x-4 group-hover:translate-x-0" />
      </div>

      <div 
        ref={rowRef}
        className="flex overflow-x-auto scrollbar-hide space-x-4 md:space-x-6 px-6 md:px-24 pb-10 snap-x snap-mandatory"
      >
        {items.map((item) => (
          <div key={item.id} className="snap-start">
            <StyleCard 
              image={item.image} 
              title={item.title} 
              tag={item.tag} 
              onClick={() => onCardClick(item)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
