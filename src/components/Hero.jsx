import { useEffect, useState } from 'react';
import { MoveRight, Mail, GitCommitHorizontal } from 'lucide-react';
import Link from 'next/link';
import AnimatedPage from './AnimatedPage';
import { usePortfolioContent } from '../context/PortfolioContentContext';

const formatTimeAgo = (iso) => {
  if (!iso) return '';
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

const Hero = () => {
  const { profile } = usePortfolioContent();
  const [latestRepo, setLatestRepo] = useState(null);

  useEffect(() => {
    if (!profile?.githubUsername) return;
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=pushed&per_page=5`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((repos) => {
        const active = Array.isArray(repos) ? repos.find((r) => !r.fork) : null;
        if (active) setLatestRepo(active);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [profile?.githubUsername]);

  const content = (
    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-primary-blue text-xs font-bold uppercase tracking-widest mb-8">
          <span className="flex h-2 w-2 rounded-full bg-primary-blue animate-pulse" />
          {profile.availability}
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-blue-50 mb-8 !leading-[1.1] tracking-tighter">
          {profile.heroHeadline.before}{' '}
          <span className="text-primary-blue font-serif italic">{profile.heroHeadline.emphasis}</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 dark:text-blue-300 mb-12 leading-relaxed max-w-2xl font-medium">
          I'm <span className="font-bold text-slate-900 dark:text-blue-50">{profile.firstName}</span>, {profile.heroSummary}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <Link
            href="/projects"
            className="btn-primary flex items-center justify-center gap-2 group px-8 py-4 text-base"
          >
            Explore My Work
            <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="btn-secondary text-center px-8 py-4 text-base font-mono tracking-tight flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4" />
            {profile.email}
          </a>
        </div>

        {latestRepo && (
          <a
            href={latestRepo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-100/80 dark:bg-blue-900/40 border border-slate-200/70 dark:border-blue-800/60 text-xs text-slate-600 dark:text-blue-200 hover:border-primary-blue/40 transition-colors"
          >
            <GitCommitHorizontal className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>
              Currently shipping in <strong className="font-mono text-slate-900 dark:text-blue-50">{latestRepo.name}</strong>
              {latestRepo.pushed_at ? ` · ${formatTimeAgo(latestRepo.pushed_at)}` : ''}
            </span>
          </a>
        )}
      </div>
    </div>
  );

  return (
    <AnimatedPage className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-white dark:bg-blue-950 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-blue/5 rounded-full blur-[120px] pointer-events-none" />
      {content}
    </AnimatedPage>
  );
};

export default Hero;
