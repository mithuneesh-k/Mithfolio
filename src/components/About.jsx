import AnimatedPage from './AnimatedPage';
import { usePortfolioContent } from '../context/PortfolioContentContext';

const About = () => {
  const { profile, education } = usePortfolioContent();
  return (
    <AnimatedPage className="min-h-[calc(100vh-80px)] py-20 bg-white dark:bg-blue-950">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-16 items-start mb-24">
          <div className="lg:col-span-1">
            <h2 className="text-sm font-bold tracking-[0.2em] text-primary-blue uppercase mb-6">Identity</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-blue-50 leading-[1.1] tracking-tighter">My Journey <span className="text-slate-300 font-light">&</span> <br/><span className="text-primary-blue italic font-serif">Philosophy</span></h3>
          </div>
          <div className="lg:col-span-2 space-y-8 text-lg text-slate-500 dark:text-blue-300 font-medium leading-relaxed">
            <p>Hi, I'm <span className="text-slate-900 dark:text-blue-50 font-bold">{profile.name}</span>. {profile.about[0]}</p>
            {profile.about.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <div className="pt-20 border-t border-slate-100 dark:border-blue-800">
          <h2 className="text-sm font-bold tracking-[0.2em] text-primary-blue uppercase mb-12 text-center">Academic Foundation</h2>
          <div className="grid gap-8 max-w-4xl mx-auto">
            {education.map((item) => (
              <div key={item.id} className="relative pl-12 before:absolute before:left-4 before:top-0 before:bottom-0 before:w-[1px] before:bg-slate-100 last:before:hidden">
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-blue-50 border border-primary-blue/20 flex items-center justify-center text-lg z-10">
                  {item.logo}
                </div>
                <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-50 hover:border-primary-blue/20 transition-all group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-blue-50 group-hover:text-primary-blue transition-colors">{item.school}</h4>
                      <p className="text-primary-blue font-semibold">{item.degree}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-4 py-1 rounded-full bg-white dark:bg-blue-950 border border-slate-100 dark:border-blue-800 text-sm font-bold text-slate-500 dark:text-blue-300 shadow-sm">{item.period}</span>
                      <div className="text-primary-blue font-black mt-2">Grade: {item.grade}</div>
                    </div>
                  </div>
                  <p className="text-slate-600 font-medium italic mb-4">{item.details}</p>
                  {item.clubs.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.clubs.map(club => (
                        <span key={club} className="px-3 py-1 rounded-lg bg-blue-100/50 text-primary-blue text-xs font-bold uppercase tracking-wider border border-primary-blue/10">
                          {club}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default About;
