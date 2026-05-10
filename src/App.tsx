import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { ContentRow } from './components/ContentRow';
import { TechnicalDetail } from './components/TechnicalDetail';
import { Pricing } from './components/Pricing';
import { BookingCTA } from './components/BookingCTA';
import { SNSButtons } from './components/SNSButtons';
import { DetailModal } from './components/DetailModal';
import { STYLE_ROWS } from './data/mockData';

function App() {
  const [selectedStyle, setSelectedStyle] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (item: any) => {
    setSelectedStyle(item);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      <main className="pb-20">
        <Hero />
        
        <AboutMe />
        
        <div className="relative z-30 space-y-4">
          {STYLE_ROWS.map((row) => (
            <ContentRow 
              key={row.id} 
              id={row.id}
              title={row.title} 
              items={row.items} 
              onCardClick={handleCardClick}
            />
          ))}
        </div>

        <TechnicalDetail />
        
        <Pricing />
        
        <section className="px-6 md:px-24 py-24 text-center bg-zinc-950">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
              Ready for your <span className="text-primary">New Look?</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl mb-12 leading-relaxed">
              신입 디자이너만의 열정과 꼼꼼함으로 당신의 인생 스타일을 찾아드립니다.<br/> 
              지금 예약하고 특별한 런칭 할인 혜택도 놓치지 마세요.
            </p>
            <div className="flex justify-center space-x-12 md:space-x-24">
              <div className="flex flex-col items-center">
                <span className="text-primary font-black text-5xl md:text-7xl mb-2">99%</span>
                <span className="text-xs md:text-sm text-zinc-500 font-bold uppercase tracking-widest">Satisfaction</span>
              </div>
              <div className="h-20 w-[1px] bg-zinc-800 self-center" />
              <div className="flex flex-col items-center">
                <span className="text-primary font-black text-5xl md:text-7xl mb-2">500+</span>
                <span className="text-xs md:text-sm text-zinc-500 font-bold uppercase tracking-widest">Styles Created</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BookingCTA />
      <SNSButtons />
      
      <DetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        data={selectedStyle} 
      />

      <footer className="bg-black px-6 md:px-24 py-16 border-t border-zinc-900">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-zinc-600 text-sm font-bold">
          <div className="flex space-x-8">
            <span className="hover:text-primary cursor-pointer transition uppercase tracking-tighter">Instagram</span>
            <span className="hover:text-primary cursor-pointer transition uppercase tracking-tighter">KakaoTalk</span>
            <span className="hover:text-primary cursor-pointer transition uppercase tracking-tighter">Naver Blog</span>
          </div>
          <p className="tracking-tighter">© 2026 DESIGNER JI-YOUNG. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
