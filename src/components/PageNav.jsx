import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteSections } from '../data/siteSections';

const PageNav = () => {
  const pathname = usePathname();
  const currentIdx = siteSections.findIndex(p => p.path === pathname);

  const prev = currentIdx > 0 ? siteSections[currentIdx - 1] : null;
  const next = currentIdx >= 0 && currentIdx < siteSections.length - 1 ? siteSections[currentIdx + 1] : null;

  if (!prev && !next) return null;

  return (
    <div className="border-t border-slate-100 dark:border-blue-800 bg-white dark:bg-blue-950">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-stretch justify-between min-h-[80px]">
          {/* Prev */}
          {prev ? (
            <Link
              href={prev.path}
              className="group flex items-center gap-4 py-6 pr-8 text-left hover:text-primary-blue transition-colors"
            >
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-primary-blue group-hover:text-primary-blue group-hover:bg-blue-50 transition-all">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5">Previous</div>
                <div className="text-sm font-bold text-slate-700 group-hover:text-primary-blue transition-colors">{prev.label}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {/* Page dots */}
          <div className="hidden md:flex items-center gap-2 self-center">
            {siteSections.map((p, i) => (
              <Link
                key={p.path}
                href={p.path}
                title={p.label}
                className={`transition-all rounded-full ${
                  i === currentIdx
                    ? 'w-6 h-2 bg-primary-blue'
                    : i < currentIdx
                    ? 'w-2 h-2 bg-primary-blue/40 hover:bg-primary-blue/70'
                    : 'w-2 h-2 bg-slate-200 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          {/* Next */}
          {next ? (
            <Link
              href={next.path}
              className="group flex items-center gap-4 py-6 pl-8 text-right hover:text-primary-blue transition-colors"
            >
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5">Next</div>
                <div className="text-sm font-bold text-slate-700 group-hover:text-primary-blue transition-colors">{next.label}</div>
              </div>
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-primary-blue group-hover:text-primary-blue group-hover:bg-blue-50 transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};

export default PageNav;
