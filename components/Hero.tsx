import React from 'react';
import { Play, Cpu, Code } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 px-6 container mx-auto min-h-screen flex items-center">
      {/* Background Decor Elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-cyan/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="flex flex-col items-start max-w-4xl relative z-10">
        
        {/* Tech Badge */}
        <div className="mb-6 flex items-center gap-2 border border-primary/30 bg-primary/5 px-4 py-2 rounded-none clip-cut-corners">
          <div className="w-2 h-2 bg-cyan animate-ping rounded-full"></div>
          <span className="text-cyan font-mono text-xs tracking-widest uppercase">System Ready v2.5</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-bold font-retro mb-4 tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
          DOUGLAS<br />
          <span className="text-primary drop-shadow-[0_0_10px_rgba(139,43,245,0.5)]">BRAGA</span>
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-mono mb-8 text-gray-400 border-l-4 border-cyan pl-4 flex items-center gap-3">
          <Code className="text-cyan" size={28} />
          <span>Desenvolvedor <span className="text-white bg-primary/20 px-2">Web</span></span>
        </h2>

        <p className="text-gray-400 max-w-xl mb-10 font-mono text-sm leading-relaxed border border-white/5 p-4 bg-black/40 backdrop-blur-sm">
          <span className="text-primary">const</span> <span className="text-cyan">profile</span> = <span className="text-yellow-300">{"{"}</span><br/>
          &nbsp;&nbsp;role: <span className="text-green-400">"Web Developer"</span>,<br/>
          &nbsp;&nbsp;mission: <span className="text-green-400">"Build scalable tech solutions"</span>,<br/>
          &nbsp;&nbsp;status: <span className="text-green-400">"Available for hire"</span><br/>
          <span className="text-yellow-300">{"}"}</span>;
        </p>

        <div className="flex flex-wrap gap-4">
          <a 
            href="#projects"
            onClick={(e) => handleScroll(e, '#projects')}
            className="relative group bg-transparent border border-white/20 text-white font-bold px-8 py-4 clip-cut-corners hover:border-cyan hover:shadow-[0_0_15px_rgba(0,243,255,0.3)] transition-all duration-300 inline-block"
          >
             <span className="flex items-center gap-3 font-retro text-xl tracking-wider group-hover:text-cyan transition-colors">
               <Play size={16} className="fill-current" />
               VER_PROJETOS
             </span>
          </a>
        </div>
      </div>
      
      {/* Decorative Right Side Element (Desktop) */}
      <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 opacity-20">
         <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-4 h-4 border border-white/50"></div>
            ))}
         </div>
         <Cpu size={200} strokeWidth={0.5} className="mt-8 text-white" />
      </div>
    </section>
  );
};

export default Hero;