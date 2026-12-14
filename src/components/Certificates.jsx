import { useEffect, useState } from 'react';
import AnimatedPage from './AnimatedPage';
import { Award, Trophy, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import hackathonsData from '../content/hackathons.json';

const AchievementCarousel = ({ title, items = [], icon: Icon }) => { // eslint-disable-line no-unused-vars
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  const current = items[index];
  if (!current) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-blue-50">
          {title}
        </h3>

        {items.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Previous ${title}`}
              onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-blue-800 bg-white dark:bg-blue-950 flex items-center justify-center hover:border-primary-blue transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label={`Next ${title}`}
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-blue-800 bg-white dark:bg-blue-950 flex items-center justify-center hover:border-primary-blue transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Complete Certificate Image with Bottom Overlay */}
      <div className="relative rounded-3xl border border-slate-200/80 dark:border-blue-800 bg-slate-100 dark:bg-blue-950 overflow-hidden shadow-xl">
        <img
          src={current.image}
          alt={current.title}
          className="w-full max-h-[520px] object-contain mx-auto block"
        />

        {/* High-contrast frosted overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-slate-950/85 backdrop-blur-md border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Left Icon Badge */}
            <div className="w-11 h-11 rounded-2xl bg-primary-blue text-white flex items-center justify-center shrink-0 shadow-lg">
              <Icon className="w-5 h-5" />
            </div>

            {/* Right Details */}
            <div className="flex-1 min-w-0 text-white">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-sky-300 mb-0.5">
                <span>{current.org}</span>
                <span>·</span>
                <span>{current.date}</span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold truncate text-white">{current.title}</h4>

              {current.description && (
                <p className="text-xs sm:text-sm text-slate-200/90 line-clamp-2 mt-1">
                  {current.description}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {(current.skills || []).slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/15 text-white backdrop-blur-sm border border-white/15"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {current.link && (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-300 hover:text-white"
                  >
                    Verify <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {items.length > 1 && (
        <div className="flex justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to ${item.title}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-8 bg-primary-blue' : 'w-2 bg-slate-300 dark:bg-blue-800'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

const Certificates = () => {
  const { certifications = [] } = usePortfolioContent();

  return (
    <AnimatedPage className="min-h-[calc(100vh-80px)] py-14 bg-slate-50 dark:bg-blue-900/50 text-slate-900 dark:text-blue-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%] rounded-full bg-primary-blue/5 blur-[120px]" />
        <div className="absolute bottom-[10%] -left-[10%] w-[35%] h-[40%] rounded-full bg-indigo-500/5 blur-[100px]" />
      </div>
      <div className="container mx-auto px-6 max-w-4xl space-y-12 relative z-10">
        <AchievementCarousel
          title="Certifications"
          items={certifications}
          icon={Award}
        />

        <AchievementCarousel
          title="Hackathons"
          items={hackathonsData}
          icon={Trophy}
        />
      </div>
    </AnimatedPage>
  );
};

export default Certificates;
