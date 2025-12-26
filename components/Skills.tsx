import React from 'react';
import { SKILLS, CERTIFICATES } from '../constants';
import { Skill } from '../types';
import { Cpu } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a] border-t border-white/5 relative">
      <div className="container mx-auto px-6 text-center">
        
        {/* Skills Section */}
        <div className="mb-24">
          <div className="inline-block border border-primary/30 px-4 py-1 rounded-full bg-primary/5 mb-6">
             <span className="text-primary font-mono text-xs tracking-widest uppercase flex items-center gap-2">
               <Cpu size={14} /> System Capabilities
             </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-retro mb-16 text-white">
            Módulos de <span className="text-cyan">Habilidade</span>
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 justify-items-center">
            {SKILLS.map((skill) => (
              <SkillItem key={skill.name} skill={skill} />
            ))}
          </div>
        </div>

        {/* Certificates Section */}
        <div className="relative p-8 border border-white/10 bg-white/5 rounded-lg max-w-4xl mx-auto">
          {/* Decorative screws */}
          <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-gray-700"></div>
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-gray-700"></div>
          <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-gray-700"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-gray-700"></div>

          <h2 className="text-3xl font-bold font-retro mb-10 text-white flex items-center justify-center gap-3">
             <span className="w-2 h-8 bg-cyan"></span>
             Certificações & Licenças
             <span className="w-2 h-8 bg-cyan"></span>
          </h2>
          <div className="flex flex-wrap justify-center gap-10">
            {CERTIFICATES.map((cert) => (
              <CertificateItem key={cert.name} skill={cert} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

// Reusable Tech Icon Component
const SkillItem: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="group flex flex-col items-center">
    <div 
      className="relative w-32 h-32 flex items-center justify-center bg-[#111] border border-white/10 group-hover:border-[color:var(--skill-color)] transition-all duration-300 mb-6 clip-cut-corners hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] overflow-hidden"
      style={{ '--skill-color': skill.color } as React.CSSProperties}
    >
      {/* Background glow effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300" 
        style={{ 
          background: `radial-gradient(circle at center, ${skill.color}, transparent 70%)` 
        }}
      ></div>

      {skill.svgPath ? (
        <svg 
          viewBox={skill.viewBox || "0 0 24 24"} 
          className="w-16 h-16 fill-current z-10 transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(var(--skill-rgb))]"
          style={{ 
            color: skill.color,
            filter: `drop-shadow(0 0 2px ${skill.color})` // Always slight glow for visibility
          }}
        >
          <path d={skill.svgPath} />
        </svg>
      ) : (
        <span 
          className="text-4xl font-bold font-retro z-10" 
          style={{ color: skill.color }}
        >
          {skill.icon}
        </span>
      )}
      
      {/* Corner accents */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/20 group-hover:border-[color:var(--skill-color)] transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/20 group-hover:border-[color:var(--skill-color)] transition-colors"></div>
    </div>
    
    <span className="text-base font-mono font-bold text-gray-400 group-hover:text-white transition-colors tracking-wide">{skill.name}</span>
    
    {/* Loading bar underneath */}
    <div className="h-1.5 w-16 bg-gray-800 mt-3 rounded-full overflow-hidden">
       <div 
         className="h-full w-0 group-hover:w-full transition-all duration-700 ease-out" 
         style={{ backgroundColor: skill.color }}
       ></div>
    </div>
  </div>
);

const CertificateItem: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="flex items-center gap-4 bg-black/40 p-4 border border-white/5 hover:border-primary/50 transition-colors w-full md:w-auto min-w-[280px] group">
    <div 
      className="w-12 h-12 flex items-center justify-center rounded-sm bg-[#252525] font-bold font-retro border border-white/10 overflow-hidden group-hover:border-[color:var(--skill-color)] transition-colors"
      style={{ '--skill-color': skill.color } as React.CSSProperties}
    >
      {skill.svgPath ? (
        <svg 
          viewBox={skill.viewBox || "0 0 24 24"} 
          className="w-7 h-7 fill-current"
          style={{ color: skill.color }}
        >
          <path d={skill.svgPath} />
        </svg>
      ) : (
        <span style={{ color: skill.color }}>{skill.icon}</span>
      )}
    </div>
    <div className="flex flex-col items-start">
        <span className="text-xs text-gray-500 font-mono mb-1 flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          VERIFIED
        </span>
        <span className="text-sm text-white font-bold tracking-wide uppercase group-hover:text-cyan transition-colors">{skill.name}</span>
    </div>
  </div>
);

export default Skills;