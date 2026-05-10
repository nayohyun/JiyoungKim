import { HERO_DATA } from '../data/mockData';
import { motion } from 'framer-motion';
import { Award, Heart, Sparkles, User } from 'lucide-react';

export const AboutMe = () => {
  return (
    <section id="about" className="px-6 md:px-24 py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-2 border-zinc-800 shadow-2xl relative z-10">
              <img 
                src={HERO_DATA.profileImage} 
                alt={HERO_DATA.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl z-0" />
            <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 hidden md:block z-20">
               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ repeat: Infinity, duration: 3 }}
                 className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl shadow-xl flex items-center space-x-3"
               >
                 <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                    <Sparkles className="w-6 h-6" />
                 </div>
                 <div>
                   <p className="text-white font-black text-sm uppercase">Signature</p>
                   <p className="text-zinc-500 text-xs font-bold uppercase">Color Expert</p>
                 </div>
               </motion.div>
            </div>
          </motion.div>

          {/* Text Content Area */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary font-black tracking-widest text-sm uppercase mb-4 block">디자이너 소개</span>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                안녕하세요,<br/>디자이너 <span className="text-primary underline decoration-primary/30 underline-offset-8 italic">김지영</span>입니다.
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl leading-relaxed font-medium">
                "헤어 디자인은 단순한 시술이 아닌, 고객님의 숨겨진 가치를 찾아드리는 예술적 과정입니다."
                <br/><br/>
                저는 신입 디자이너만이 가질 수 있는 뜨거운 열정과, 
                작은 디테일 하나 놓치지 않는 꼼꼼함으로 
                고객님의 일상에 영화 같은 특별함을 선물하고자 합니다. 
                트렌드를 앞서가는 감각과 깊이 있는 소통으로 
                오직 당신만을 위한 최상의 스타일을 약속드립니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-8">
              <div className="space-y-4">
                <h4 className="text-white font-black flex items-center text-lg">
                  <Award className="w-5 h-5 mr-3 text-primary" /> Career & Education
                </h4>
                <ul className="space-y-3 text-zinc-500 text-sm font-bold">
                  <li>• Vidal Sassoon ABC Cut Course</li>
                  <li>• L'Oreal Professional Color Diploma</li>
                  <li>• Milbon Color Specialist Master</li>
                  <li>• 2024 Trending Hair Seminar</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-black flex items-center text-lg">
                  <Heart className="w-5 h-5 mr-3 text-primary" /> Signature Tech
                </h4>
                <ul className="space-y-3 text-zinc-500 text-sm font-bold">
                  <li>• 퍼스널 컬러 진단 및 디자인 염색</li>
                  <li>• 손질 편한 레이어드 컷 & C컬펌</li>
                  <li>• 얼굴형 맞춤형 세미 히피펌</li>
                  <li>• 두피 보호 저자극 프리미엄 시술</li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
               <button 
                 onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                 className="flex items-center space-x-3 text-white font-black hover:text-primary transition-colors group"
               >
                 <span>서비스 및 가격 보기</span>
                 <motion.div
                   animate={{ x: [0, 5, 0] }}
                   transition={{ repeat: Infinity, duration: 1.5 }}
                 >
                    <User className="w-5 h-5" />
                 </motion.div>
               </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
