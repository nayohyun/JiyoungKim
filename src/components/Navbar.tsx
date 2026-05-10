import { useEffect, useState } from 'react';
import { Search, Bell } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) setIsScrolled(true);
      else setIsScrolled(false);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-[1000] transition-all duration-500 px-6 md:px-24 py-4 flex items-center justify-between ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-xl' : 'bg-transparent'}`}>
      <div className="flex items-center space-x-12">
        <h1 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-primary font-black text-2xl tracking-tighter cursor-pointer hover:scale-105 transition-transform"
        >
          DESIGNER PORTFOLIO
        </h1>
        <ul className="hidden lg:flex items-center space-x-8 text-sm font-black text-zinc-400">
          <li onClick={() => scrollToSection('about')} className="hover:text-white cursor-pointer transition">ABOUT</li>
          <li onClick={() => scrollToSection('styles')} className="hover:text-white cursor-pointer transition">STYLES</li>
          <li onClick={() => scrollToSection('transformation')} className="hover:text-white cursor-pointer transition">BEFORE & AFTER</li>
          <li onClick={() => scrollToSection('growth')} className="hover:text-white cursor-pointer transition">GROWTH</li>
          <li onClick={() => scrollToSection('pricing')} className="hover:text-white cursor-pointer transition">PRICING</li>
        </ul>
      </div>

      <div className="flex items-center space-x-6 text-white">
        <Search className="w-5 h-5 cursor-pointer hover:text-primary transition" />
        <Bell className="w-5 h-5 cursor-pointer hover:text-primary transition" />
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-black font-black text-xs cursor-pointer hover:rotate-12 transition-transform">
          JY
        </div>
      </div>
    </nav>
  );
};
