import React from 'react';
import { Linkedin, Github, Instagram, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-5xl font-bold font-retro mb-4">
             Inicializar <span className="text-primary">Protocolo de Conexão</span>
           </h2>
           <p className="font-mono text-gray-500 text-sm">Connect_to(network=SOCIAL)</p>
        </div>

        <div className="bg-[#0f0f0f] border border-white/10 p-1 md:p-2 relative shadow-2xl">
           {/* Window Header */}
           <div className="bg-[#1a1a1a] py-2 px-4 flex items-center justify-between mb-1">
              <span className="text-xs font-mono text-gray-500">root@douglas-braga:~/connections</span>
              <div className="flex gap-2">
                 <div className="w-3 h-3 bg-gray-700 rounded-sm"></div>
                 <div className="w-3 h-3 bg-gray-700 rounded-sm"></div>
              </div>
           </div>

           <div className="bg-black p-8 md:p-12 font-mono text-sm relative overflow-hidden flex flex-col items-center justify-center">
               {/* Grid Background */}
               <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full relative z-10">
                  
                  {/* LinkedIn */}
                  <SocialCard 
                    icon={Linkedin} 
                    label="LINKEDIN" 
                    href="https://www.linkedin.com/in/douglasnbraga/" 
                    color="#0077b5"
                    username="Douglas Braga"
                  />

                  {/* GitHub */}
                  <SocialCard 
                    icon={Github} 
                    label="GITHUB" 
                    href="https://github.com/dougsnb" 
                    color="#ffffff"
                    username="@dougsnb"
                  />

                  {/* Instagram */}
                  <SocialCard 
                    icon={Instagram} 
                    label="INSTAGRAM" 
                    href="https://instagram.com/dougsnb" 
                    color="#e1306c"
                    username="@dougsnb"
                  />
                  
               </div>

               <div className="mt-10 text-center text-gray-600 text-xs">
                 <span className="animate-pulse">_WAITING_FOR_CONNECTION...</span>
               </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const SocialCard: React.FC<{ 
  icon: React.ElementType, 
  label: string, 
  href: string, 
  color: string,
  username: string 
}> = ({ icon: Icon, label, href, color, username }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="group flex flex-col items-center p-8 border border-white/10 hover:border-[color:var(--hover-color)] bg-white/5 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
    style={{ '--hover-color': color } as React.CSSProperties}
  >
    {/* Hover scanline */}
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[color:var(--hover-color)] to-transparent opacity-0 group-hover:opacity-5 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 pointer-events-none"></div>
    
    <div className="absolute top-0 left-0 w-full h-[2px] bg-[color:var(--hover-color)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    
    <div 
      className="p-4 rounded-lg bg-black border border-white/10 mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_0_15px_var(--hover-color)]"
      style={{ color: color }}
    >
      <Icon size={32} />
    </div>
    
    <span className="text-gray-500 text-[10px] tracking-[0.2em] mb-2 font-mono uppercase">CONNECT::{label}</span>
    <span className="text-white font-bold font-retro text-lg group-hover:text-[color:var(--hover-color)] transition-colors flex items-center gap-2">
      {username} <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </span>
  </a>
);

export default Contact;