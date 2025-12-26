import React from 'react';
import { Linkedin, Github, Twitter, Instagram, Terminal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Image Side */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-cyan transition-all group-hover:top-0 group-hover:left-0"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-primary transition-all group-hover:bottom-0 group-hover:right-0"></div>

              <div className="relative w-72 h-72 md:w-96 md:h-96 bg-zinc-900 clip-cut-corners overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 z-10 mix-blend-overlay"></div>

                  <img
                  src="/images/profile.jpg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = '/images/profile.jpg';
                  }}
                  alt="Douglas Braga"
                  className="w-full h-full object-cover object-center filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                />


                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20"></div>
              </div>

              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-cyan tracking-widest bg-black px-2 border border-cyan/30">
                IMG_DATA_014.PNG
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-2 mb-2 text-primary/80 font-mono text-sm">
              <Terminal size={14} />
              <span>USER_BIO.TXT</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold font-retro mb-8 uppercase tracking-wide">
              Sobre{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan">
                Mim
              </span>
            </h2>

            <div className="bg-surface/50 border border-white/5 p-6 md:p-8 backdrop-blur-sm relative">
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[30px] border-t-primary border-l-[30px] border-l-transparent opacity-50"></div>

              <h3 className="text-lg font-bold mb-6 text-white font-mono border-b border-white/10 pb-4">
                {'>'} System.Role:{' '}
                <span className="text-cyan">Web Developer</span>
              </h3>

              <div className="text-gray-400 space-y-4 text-sm font-mono leading-relaxed">
                <p>
                  <span className="text-primary">{'>>'}</span>{' '}
                  Olá! Sou o Douglas, um entusiasta da tecnologia atualmente cursando Análise e Desenvolvimento de Sistemas. Minha jornada na programação começou com o desejo de transformar ideias em realidade digital, o que me levou a mergulhar no universo do Desenvolvimento Web e de Aplicações Python.
                </p>

                <p>
                  <span className="text-primary">{'>>'}</span>{' '}
                  Hoje, meu foco é construir interfaces e sistemas funcionais, enquanto exploro o campo da{' '}
                  <strong className="text-cyan font-normal">
                    Inteligência Artificial
                  </strong>{' '}
                  para entender como a tecnologia pode solucionar problemas complexos. Estou sempre em busca de desafios que me permitam aprender e evoluir minhas habilidades como desenvolvedor.
                </p>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <SocialIcon Icon={Linkedin} label="LNK" href="https://www.linkedin.com/in/douglasnbraga/" />
              <SocialIcon Icon={Github} label="GIT" href="https://github.com/dougsnb" />
              <SocialIcon Icon={Twitter} label="TWT" href="https://twitter.com/dougsnb" />
              <SocialIcon Icon={Instagram} label="INS" href="https://instagram.com/dougsnb" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialIcon = ({
  Icon,
  label,
  href,
}: {
  Icon: React.ElementType;
  label: string;
  href: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex flex-col items-center gap-1"
  >
    <div className="p-3 border border-white/20 bg-white/5 hover:bg-primary hover:border-primary hover:text-white text-gray-400 transition-all duration-300 clip-cut-corners">
      <Icon size={20} />
    </div>
    <span className="text-[10px] font-mono text-gray-600 group-hover:text-cyan transition-colors">
      {label}
    </span>
  </a>
);

export default About;
