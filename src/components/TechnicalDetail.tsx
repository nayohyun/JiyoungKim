import { TECHNICAL_DETAIL } from '../data/mockData';
import { Play } from 'lucide-react';

export const TechnicalDetail = () => {
  return (
    <section className="px-6 md:px-24 py-20 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-12">
          Technical <span className="text-primary">Insight</span>
        </h2>
        
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3 relative group rounded-2xl overflow-hidden shadow-2xl aspect-video">
            <video 
              src={TECHNICAL_DETAIL.processVideo} 
              className="w-full h-full object-cover"
              muted
              loop
              autoPlay
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
              <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center text-black">
                <Play className="w-8 h-8 fill-current" />
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">시술 컨셉</h3>
              <p className="text-zinc-200 leading-relaxed text-lg">
                {TECHNICAL_DETAIL.description}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
              <div>
                <h4 className="text-xs font-bold text-zinc-500 uppercase mb-1">사용 제품</h4>
                <p className="text-sm text-zinc-300 font-medium">{TECHNICAL_DETAIL.products}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold text-zinc-500 uppercase mb-1">소요 시간</h4>
                <p className="text-sm text-zinc-300 font-medium">{TECHNICAL_DETAIL.time}</p>
              </div>
              <div className="col-span-2">
                <h4 className="text-xs font-bold text-zinc-500 uppercase mb-1">적용 테크닉</h4>
                <p className="text-sm text-zinc-300 font-medium">{TECHNICAL_DETAIL.technique}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
