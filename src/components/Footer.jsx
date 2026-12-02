import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { siteSections } from '../data/siteSections';

const Footer = () => {
  const { profile } = usePortfolioContent();
  return (
    <footer className="py-20 bg-white dark:bg-blue-950 border-t border-slate-100 dark:border-blue-800 font-inter">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
             <h4 className="text-2xl font-bold text-slate-900 dark:text-blue-50 mb-6 underline underline-offset-8 decoration-primary-blue/30 italic">{profile.shortName}.</h4>
             <p className="text-slate-500 dark:text-blue-300 max-w-sm mb-8 leading-relaxed font-medium">
                {profile.footerSummary}
             </p>
             <div className="flex gap-4">
               {[
                 { name: 'GitHub', icon: <Github className="w-5 h-5" />, href: profile.socialLinks.github },
                 { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: profile.socialLinks.linkedin },
                 { name: 'LeetCode', icon: <img src="https://leetcode.com/favicon.ico" alt="" className="w-[18px] h-[18px] grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />, href: profile.socialLinks.leetcode },
                 { name: 'Email', icon: <Mail className="w-5 h-5" />, href: `mailto:${profile.email}` }
               ].map((social) => (
                 <a 
                   key={social.name}
                   href={social.href} 
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label={social.name}
                   className="group w-10 h-10 rounded-full border border-slate-100 dark:border-blue-800 flex items-center justify-center text-slate-400 hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-all shadow-sm"
                 >
                   {social.icon}
                 </a>
               ))}
             </div>
          </div>
          <div className="md:text-right">
             <div className="text-xs font-black text-slate-300 uppercase tracking-[0.3em] mb-6">Navigation</div>
             <nav className="flex flex-col gap-3 font-bold text-slate-500 dark:text-blue-300 uppercase text-[11px] tracking-widest">
                {siteSections.map((section) => <Link key={section.id} href={section.path} className="hover:text-primary-blue transition-colors">{section.label}</Link>)}
             </nav>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-slate-50 flex justify-center items-center">
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-center">© {new Date().getFullYear()} {profile.name}. {profile.location}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
