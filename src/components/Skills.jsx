import AnimatedPage from './AnimatedPage';
import { 
  BrainCircuit, 
  Code2, 
  Terminal, 
  Star, 
  BarChart3, 
  MessageSquare, 
  Settings,
  Cpu,
  Globe,
  ShieldCheck,
  Zap,
  Briefcase,
  Users,
  Rocket,
  Languages
} from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';

const iconComponents = { BrainCircuit, Code2, Terminal, Star, BarChart3, MessageSquare, Settings, Cpu, Globe, ShieldCheck, Zap, Briefcase, Users, Rocket, Languages };
const techIcons = {
  react: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  typescript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  javascript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  tailwind: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  mysql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  github: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  cplusplus: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
};

const Skills = () => {
  const { skills: skillContent } = usePortfolioContent();
  const { technical: skillGroups, other: softSkillGroups } = skillContent;
  const Icon = ({ name, className }) => {
    const IconComponent = iconComponents[name];
    return IconComponent ? <IconComponent className={className} /> : null;
  };

  return (
    <AnimatedPage className="min-h-screen py-24 bg-white dark:bg-blue-950">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <h2 className="text-sm font-bold tracking-[0.4em] text-primary-blue uppercase mb-6 flex items-center gap-4">
             <span className="h-[1px] w-8 bg-primary-blue/30"></span>
             Expertise Matrix
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-blue-50 mb-8 !leading-tight tracking-tighter">
            Architecting solutions with <span className="text-primary-blue italic">precision.</span>
          </h3>
          <p className="text-lg text-slate-500 dark:text-blue-300 font-medium">
            Bridging complex software engineering with multilingual communication and strategic leadership.
          </p>
        </div>

        {/* Technical Section */}
        <div className="mb-32">
           <div className="grid lg:grid-cols-3 gap-12">
              {skillGroups.map((group) => (
                <div key={group.id} className="space-y-10">
                  <div className="flex items-center gap-3 border-b border-slate-100 dark:border-blue-800 pb-4">
                    <Icon name={group.icon} className="w-5 h-5 text-primary-blue" />
                    <h4 className="text-lg font-bold text-slate-900 dark:text-blue-50 uppercase tracking-tight">{group.title}</h4>
                  </div>
                  <div className="space-y-6">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="group flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-blue-900/50 border border-slate-100 dark:border-blue-800 flex items-center justify-center p-2.5 group-hover:bg-white dark:bg-blue-950 group-hover:border-primary-blue/30 group-hover:shadow-lg transition-all duration-300">
                           {skill.logo ? (
                             <img src={techIcons[skill.logo]} alt="" className="w-full h-full grayscale group-hover:grayscale-0 transition-all opacity-60 group-hover:opacity-100" />
                           ) : (
                             <div className="text-slate-400 group-hover:text-primary-blue transition-colors">
                               <Icon name={skill.icon} className="w-6 h-6" />
                             </div>
                           )}
                        </div>
                        <div>
                           <div className="text-sm font-bold text-slate-900 dark:text-blue-50 uppercase tracking-wide group-hover:text-primary-blue transition-colors">{skill.name}</div>
                           <div className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-widest">{skill.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Strategic Section */}
        <div className="pt-24 border-t border-slate-100 dark:border-blue-800">
           <div className="grid md:grid-cols-3 gap-8">
              {softSkillGroups.map((group) => (
                <div key={group.id} className="p-8 rounded-3xl bg-slate-50/50 border border-slate-100 dark:border-blue-800 flex flex-col">
                  <div className="flex items-center gap-3 mb-8">
                    <Icon name={group.icon} className="w-5 h-5 text-primary-blue" />
                    <h5 className="text-base font-bold text-slate-900 dark:text-blue-50 uppercase tracking-widest">{group.title}</h5>
                  </div>
                  <div className="grid gap-4 flex-grow">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center justify-between group p-3 rounded-xl hover:bg-white dark:bg-blue-950 hover:shadow-sm transition-all border border-transparent hover:border-slate-100 dark:border-blue-800">
                         <div className="flex items-center gap-3">
                            <div className="text-slate-300 group-hover:text-primary-blue transition-colors text-lg">
                                {iconComponents[skill.icon] ? <Icon name={skill.icon} className="w-5 h-5" /> : skill.icon}
                            </div>
                            <span className="text-[11px] font-black text-slate-600 group-hover:text-slate-900 dark:text-blue-50 uppercase tracking-widest transition-colors">{skill.name}</span>
                         </div>
                         {skill.desc && (
                           <span className="text-[9px] font-bold text-slate-400 uppercase italic opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0 duration-300">{skill.desc}</span>
                         )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
           </div>
        </div>


      </div>
    </AnimatedPage>
  );
};

export default Skills;
