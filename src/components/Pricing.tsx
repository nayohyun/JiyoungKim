import { PRICING_DATA, PROMOTION_INFO } from '../data/mockData';
import { motion } from 'framer-motion';

export const Pricing = () => {
  return (
    <section id="pricing" className="px-6 md:px-24 py-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            서비스 <span className="text-primary">메뉴</span>
          </h2>
          <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg">
            <p className="text-primary font-bold text-lg md:text-xl">
              {PROMOTION_INFO}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {PRICING_DATA.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-black text-white border-b border-zinc-800 pb-4 flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                {category.category}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-end mb-1">
                      <span className="text-zinc-200 font-bold group-hover:text-primary transition-colors text-lg">
                        {item.name}
                      </span>
                      <span className="text-white font-black text-lg">
                        {item.price}
                      </span>
                    </div>
                    {item.info && (
                      <p className="text-zinc-500 text-xs font-medium">
                        {item.info}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 border border-zinc-800 rounded-2xl text-center bg-zinc-950/50">
           <p className="text-zinc-400 text-sm mb-4">
             * 모든 시술 가격은 기장이나 모발 상태에 따라 차이가 발생할 수 있습니다.<br/>
             * 정확한 금액은 매장 방문 후 상세 상담을 통해 안내해 드립니다.
           </p>
        </div>
      </div>
    </section>
  );
};
