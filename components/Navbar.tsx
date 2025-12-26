import React, { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // Close mobile menu if open
      setIsOpen(false);
      
      // Smooth scroll to element
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      {/* Decorative top glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 py-4 flex justify-between items-center relative">
        <a 
          href="#home" 
          onClick={(e) => handleScroll(e, '#home')}
          className="flex items-center gap-2 group"
        >
          <Terminal className="text-primary group-hover:text-cyan transition-colors" size={24} />
          <div className="flex flex-col leading-none">
            <span className="text-white font-retro text-2xl tracking-wider group-hover:text-cyan transition-colors">DOUGLAS_BRAGA</span>
            <span className="text-[10px] text-gray-500 font-mono tracking-[0.2em] group-hover:text-primary transition-colors">SYSTEM.DEV</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="relative text-sm font-retro text-gray-400 hover:text-cyan transition-colors duration-200 tracking-widest uppercase py-1 group"
            >
              <span className="relative z-10">
                <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity mr-1">&gt;</span>
                {item.label}
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <div className="h-4 w-[1px] bg-gray-700 mx-2"></div>
          <div className="flex gap-1">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] text-gray-500 font-mono">ONLINE</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-cyan transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-surface border-b border-primary/20 p-4 flex flex-col gap-4 shadow-lg shadow-primary/10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="text-lg font-retro text-gray-300 hover:text-cyan py-2 border-l-2 border-transparent hover:border-cyan pl-4 transition-all bg-white/5 hover:bg-white/10"
            >
              {`// ${item.label}`}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;