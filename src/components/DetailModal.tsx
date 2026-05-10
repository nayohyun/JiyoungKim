import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Scissors, Tag } from 'lucide-react';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
}

export const DetailModal = ({ isOpen, onClose, data }: DetailModalProps) => {
  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-900 rounded-2xl overflow-y-auto scrollbar-hide shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-black rounded-full text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid lg:grid-cols-2 gap-0 lg:gap-8">
              {/* Image Section */}
              <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full min-h-[400px]">
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 flex space-x-2">
                   <span className="bg-primary text-black text-[10px] font-black px-2 py-1 rounded">AFTER</span>
                </div>
              </div>

              {/* Info Section */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-primary font-black tracking-widest text-sm mb-2 uppercase">
                  {data.tag}
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                  {data.title}
                </h2>
                
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                  {data.description || "이 스타일에 대한 상세 설명이 준비 중입니다. 신입 디자이너의 섬세한 손길로 완성된 룩을 경험해보세요."}
                </p>

                {/* Before/After Comparison or Grid */}
                {data.beforeImage && (
                  <div className="mb-8">
                    <h4 className="text-white font-bold mb-4 flex items-center">
                      <Scissors className="w-4 h-4 mr-2 text-primary" /> 시술 전 & 후 (Before & After)
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative aspect-square rounded-lg overflow-hidden border border-zinc-800">
                        <img src={data.beforeImage} className="w-full h-full object-cover opacity-60" alt="Before" />
                        <span className="absolute top-2 left-2 bg-black/70 text-[8px] px-1.5 py-0.5 rounded">시술 전</span>
                      </div>
                      <div className="relative aspect-square rounded-lg overflow-hidden border border-primary/30">
                        <img src={data.image} className="w-full h-full object-cover" alt="After" />
                        <span className="absolute top-2 left-2 bg-primary text-black text-[8px] font-bold px-1.5 py-0.5 rounded">시술 후</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-6 pt-8 border-t border-zinc-800">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-zinc-800 rounded-lg text-primary">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">소요 시간</h4>
                      <p className="text-white font-medium">{data.time || "2-3시간"}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-zinc-800 rounded-lg text-primary">
                      <Tag className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">시작 가격</h4>
                      <p className="text-white font-medium">{data.price || "별도 문의"}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                   <button className="w-full bg-white text-black py-4 rounded-xl font-black hover:bg-primary hover:text-black transition-all transform active:scale-95">
                     이 스타일로 예약하기
                   </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
