import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Folder } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-background relative">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-[2px] w-12 bg-primary"></div>
          <h2 className="text-4xl md:text-5xl font-bold font-retro uppercase text-center">
            Arquivos de <span className="text-cyan">Projeto</span>
          </h2>
          <div className="h-[2px] w-12 bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group relative bg-[#0f0f0f] border border-white/10 hover:border-cyan/50 transition-all duration-300 flex flex-col"
            >
              {/* Terminal Header */}
              <div className="h-8 bg-[#1a1a1a] border-b border-white/10 flex items-center justify-between px-3">
                 <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                 </div>
                 <span className="text-[10px] font-mono text-gray-500 uppercase">prj_0{project.id}.exe</span>
              </div>

              {/* Content */}
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                <img 
                  src={project.image} 
                  onError={(e) => {
                     const target = e.target as HTMLImageElement;
                     target.onerror = null; 
                     target.src = `https://picsum.photos/seed/${project.id}/600/400`;
                  }}
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter sepia-[.2] group-hover:sepia-0"
                />
                
                {/* Tech overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/60 backdrop-blur-[2px]">
                   <a 
                     href={project.link}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="border border-cyan text-cyan px-6 py-2 font-retro text-xl hover:bg-cyan hover:text-black transition-colors flex items-center gap-2"
                   >
                     <ExternalLink size={16} />
                     ACCESS_SYSTEM
                   </a>
                </div>
              </div>
              
              <div className="p-6 relative overflow-hidden">
                {/* Background number */}
                <span className="absolute right-2 top-2 text-6xl font-retro text-white/5 pointer-events-none">0{project.id}</span>
                
                <h3 className="text-xl font-bold text-white mb-2 font-retro tracking-wide flex items-center gap-2">
                  <Folder size={18} className="text-primary" />
                  {project.title}
                </h3>
                <div className="w-full bg-gray-800 h-1 mt-4 rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-2/3 group-hover:w-full transition-all duration-1000 ease-out"></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] font-mono text-gray-500">
                   <span>STATUS: COMPILED</span>
                   <span className="text-cyan">100%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;