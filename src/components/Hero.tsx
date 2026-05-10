import { HERO_DATA } from '../data/mockData';

export const Hero = () => {
  return (
    <div className="relative h-[70vh] md:h-[85vh] w-full mb-8 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      <img 
        src={HERO_DATA.mainImage} 
        className="absolute inset-0 w-full h-full object-cover"
        alt="Main Style"
      />

      {/* Hero Content */}
      <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-24 md:w-2/3 lg:w-1/2">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight">
          {HERO_DATA.name}
        </h1>
        <p className="text-zinc-200 text-base md:text-xl mb-8 font-medium italic">
          "{HERO_DATA.slogan}"
        </p>
        <p className="text-zinc-400 text-sm md:text-base mb-8 line-clamp-3 md:line-clamp-none leading-relaxed">
          {HERO_DATA.description}
        </p>
        
        <div className="flex space-x-4">
          <button className="bg-white text-black px-6 md:px-10 py-3 rounded-md font-bold hover:bg-zinc-200 transition-all transform hover:scale-105 active:scale-95">
            지금 예약하기
          </button>
          <button className="bg-zinc-700/80 text-white px-6 md:px-10 py-3 rounded-md font-bold hover:bg-zinc-600 transition-all backdrop-blur-sm">
            상세 정보
          </button>
        </div>
      </div>
    </div>
  );
};
