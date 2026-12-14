import { useState } from 'react';
import AnimatedPage from './AnimatedPage';
import { BookOpen, Calendar, Clock, Tag } from 'lucide-react';

const defaultNotes = [
  {
    id: 'split-screen-workbench',
    title: 'Replacing Static Project Cards with an Interactive Workbench',
    date: 'Dec 2026',
    readTime: '3 min read',
    tag: 'UI / UX',
    summary:
      'Why static 3-column card grids undersell engineering work, and how a split-screen workbench with live GitHub telemetry makes projects feel tangible.',
    takeaways: [
      'Pair a scannable numbered index on the left with a sticky live preview on the right.',
      'Sync repository metadata (stars, language, last push) from GitHub with localStorage caching.',
      'Keep transitions snappy (200ms) using AnimatePresence.',
    ],
  },
  {
    id: 'self-updating-portfolio',
    title: 'Zero-Touch Portfolio Updates with Sanity Webhooks & Next.js',
    date: 'Dec 2026',
    readTime: '4 min read',
    tag: 'Architecture',
    summary:
      'How to wire Sanity CMS webhooks to Next.js on-demand revalidation so content edits go live in seconds without full rebuilds.',
    takeaways: [
      'Use revalidateTag and revalidatePath inside a secured /api/revalidate route.',
      'Surface live GitHub activity in the Hero so the site always reflects what you are shipping.',
    ],
  },
];

const Notes = () => {
  const [selectedId, setSelectedId] = useState(defaultNotes[0].id);
  const activeNote = defaultNotes.find((n) => n.id === selectedId) || defaultNotes[0];

  return (
    <AnimatedPage className="min-h-[calc(100vh-80px)] py-20 bg-slate-50 dark:bg-blue-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <div className="mb-12">
          <h2 className="text-sm font-bold tracking-[0.2em] text-primary-blue uppercase mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> Engineering Notes
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-blue-50 leading-[1.1]">
            Writing &amp; Tradeoffs
          </h3>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-3">
            {defaultNotes.map((note) => {
              const isActive = note.id === activeNote.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={`text-left p-5 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-white dark:bg-blue-950 border-primary-blue/50 shadow-md'
                      : 'bg-white/60 dark:bg-blue-950/40 border-slate-200/70 dark:border-blue-800/60 hover:bg-white dark:hover:bg-blue-950'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-primary-blue mb-1.5">
                    <Tag className="w-3 h-3" />
                    <span>{note.tag}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-blue-50 text-base leading-snug">
                    {note.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-400 dark:text-blue-300/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {note.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {note.readTime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <article className="md:col-span-7 bg-white dark:bg-blue-950 rounded-3xl border border-slate-200/80 dark:border-blue-800 p-8 shadow-xl shadow-blue-500/5">
            <div className="flex items-center gap-3 text-xs font-mono text-primary-blue mb-3">
              <span>{activeNote.tag}</span>
              <span>·</span>
              <span>{activeNote.date}</span>
              <span>·</span>
              <span>{activeNote.readTime}</span>
            </div>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-blue-50 mb-4 leading-snug">
              {activeNote.title}
            </h4>
            <p className="text-slate-600 dark:text-blue-200/85 leading-relaxed mb-6">
              {activeNote.summary}
            </p>
            <div className="pt-5 border-t border-slate-100 dark:border-blue-800">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-blue-300 mb-3">
                Key Takeaways
              </h5>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-blue-100">
                {activeNote.takeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-blue mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Notes;
