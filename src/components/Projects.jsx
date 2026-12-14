import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import AnimatedPage from './AnimatedPage';
import {
  ArrowUpRight,
  Star,
  GitFork,
  ExternalLink,
  Activity,
  Clock,
  Code2,
  FolderGit2,
  GitCommitHorizontal,
} from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';

const languageColors = {
  JavaScript: 'from-yellow-400/20 to-yellow-500/10 text-yellow-600 border-yellow-200',
  TypeScript: 'from-blue-400/20 to-blue-500/10 text-blue-600 border-blue-200',
  Python: 'from-green-400/20 to-green-500/10 text-green-600 border-green-200',
  HTML: 'from-orange-400/20 to-orange-500/10 text-orange-600 border-orange-200',
  CSS: 'from-indigo-400/20 to-indigo-500/10 text-indigo-600 border-indigo-200',
  Dart: 'from-cyan-400/20 to-cyan-500/10 text-cyan-600 border-cyan-200',
  Java: 'from-red-400/20 to-red-500/10 text-red-600 border-red-200',
  default: 'from-slate-400/20 to-slate-500/10 text-slate-600 border-slate-200',
};

const readCachedRepos = () => {
  if (typeof window === 'undefined') return [];
  try {
    const cached = JSON.parse(localStorage.getItem('github_repos') || '[]');
    return Array.isArray(cached) ? cached : [];
  } catch {
    return [];
  }
};

const useGithubRepos = (username) => {
  const [repos, setRepos] = useState(readCachedRepos);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const fetchRepos = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, { signal: controller.signal });
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
        const data = await response.json();
        const originalRepos = data.filter((repo) => !repo.fork);
        setRepos(originalRepos);
        try {
          localStorage.setItem('github_repos', JSON.stringify(originalRepos));
        } catch {
          // The static project catalog remains available when storage is disabled.
        }
      } catch (error) {
        if (error.name !== 'AbortError') console.warn('Could not refresh GitHub project details:', error);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchRepos();
    return () => controller.abort();
  }, [username]);

  return { repos, loading };
};

const formatRelativeTime = (isoDate) => {
  if (!isoDate) return null;
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return 'Updated today';
  if (days === 1) return 'Updated 1d ago';
  if (days < 30) return `Updated ${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `Updated ${months}mo ago`;
  return `Updated ${Math.floor(months / 12)}y ago`;
};

const Projects = () => {
  const { projects: featuredProjects, profile } = usePortfolioContent();
  const { repos, loading } = useGithubRepos(profile.githubUsername);
  const [activeId, setActiveId] = useState(null);

  const projects = useMemo(
    () =>
      featuredProjects.map((project) => {
        const repository = repos.find(
          (repo) => repo.name.toLowerCase() === project.repository.toLowerCase()
        );
        return { ...project, repositoryData: repository };
      }),
    [featuredProjects, repos]
  );

  const activeProject = projects.find((p) => p.id === activeId) || projects[0] || null;
  const [commits, setCommits] = useState([]);

  useEffect(() => {
    if (!activeProject?.repository || !profile?.githubUsername) return;
    const controller = new AbortController();
    fetch(
      `https://api.github.com/repos/${profile.githubUsername}/${activeProject.repository}/commits?per_page=3`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setCommits(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [activeProject?.repository, profile?.githubUsername]);

  const activeRepo = activeProject?.repositoryData;
  const activeLangStyle = languageColors[activeRepo?.language] || languageColors.default;
  const activeRepoUrl =
    activeRepo?.html_url ||
    activeProject?.repositoryUrl ||
    `${profile.socialLinks.github}/${activeProject?.repository}`;
  const activeLiveUrl = activeProject?.liveUrl || activeRepo?.homepage;
  const activePreviewImage = activeProject?.image;
  const updatedLabel = formatRelativeTime(activeRepo?.pushed_at || activeRepo?.updated_at);

  return (
    <AnimatedPage className="min-h-[calc(100vh-80px)] py-20 bg-slate-50 dark:bg-blue-900/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%] rounded-full bg-primary-blue/5 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[30%] h-[50%] rounded-full bg-indigo-500/5 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-blue-50 leading-[1.1]">
            Projects
          </h2>
        </div>

        {activeProject && (
          <div className="space-y-8">
            {/* Compact Single-Line Horizontal Project Tabs */}
            <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Projects">
              {projects.map((project, index) => {
                const isActive = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(project.id)}
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold border transition-all ${
                      isActive
                        ? 'bg-primary-blue text-white border-primary-blue shadow-md'
                        : 'bg-white dark:bg-blue-950 text-slate-700 dark:text-blue-200 border-slate-200 dark:border-blue-800 hover:border-primary-blue/40'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-white/80' : 'text-slate-400 dark:text-blue-400'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{project.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Full-Page Project View Below Tabs */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-10"
              >
                {/* Top Header + Links */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-blue-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500 dark:text-blue-300 mb-2">
                      <span className="px-3 py-1 rounded-full bg-primary-blue/10 text-primary-blue border border-primary-blue/20">
                        {activeProject.type || 'Personal Project'}
                      </span>
                      {activeRepo?.language && (
                        <span
                          className={`bg-gradient-to-br ${activeLangStyle} px-3 py-1 rounded-full border flex items-center gap-1.5`}
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          {activeRepo.language}
                        </span>
                      )}
                      {activeRepo && (
                        <span className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-yellow-500" />
                          {activeRepo.stargazers_count}
                        </span>
                      )}
                      {activeRepo?.forks_count > 0 && (
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5 text-slate-400" />
                          {activeRepo.forks_count}
                        </span>
                      )}
                      {updatedLabel && (
                        <span className="flex items-center gap-1 text-slate-400 dark:text-blue-300/80 font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          {updatedLabel}
                        </span>
                      )}
                      {!activeRepo && loading && (
                        <span className="text-slate-400 font-medium">Syncing GitHub…</span>
                      )}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-blue-50">
                      {activeProject.title}
                    </h3>
                  </div>

                  {/* Links on Top */}
                  <div className="flex flex-wrap items-center gap-3">
                    {activeLiveUrl && (
                      <a
                        href={activeLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-blue text-white text-sm font-bold hover:opacity-90 transition-opacity"
                      >
                        Live Demo <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={activeRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-blue-950 border border-slate-200 dark:border-blue-800 text-slate-700 dark:text-blue-100 text-sm font-bold hover:border-primary-blue/40 transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" /> Source
                    </a>
                  </div>
                </div>

                {/* Clean Full-Width Image */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-blue-800 bg-slate-100 dark:bg-blue-900">
                  <img
                    src={activePreviewImage}
                    alt={`${activeProject.title} preview`}
                    onError={(e) => {
                      if (e.currentTarget.src !== activeProject.image) {
                        e.currentTarget.src = activeProject.image;
                      }
                    }}
                    className="w-full max-h-[460px] object-cover object-top"
                  />
                </div>

                {/* About & Why I Built This */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary-blue">
                      About
                    </h4>
                    <p className="text-slate-600 dark:text-blue-200/90 leading-relaxed">
                      {activeRepo?.description || activeProject.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary-blue">
                      Why I Built This
                    </h4>
                    <p className="text-slate-600 dark:text-blue-200/90 leading-relaxed">
                      {activeProject.whyBuilt ||
                        `I built ${activeProject.title} to solve a practical problem and explore ${activeRepo?.language || 'modern'} architecture end-to-end.`}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary-blue">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(activeProject.techStack ||
                      [activeRepo?.language, ...(activeRepo?.topics || [])].filter(Boolean)
                    ).map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-blue-950 text-slate-700 dark:text-blue-100 border border-slate-200 dark:border-blue-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent Commits */}
                {commits.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary-blue">
                      Recent Commits
                    </h4>
                    <div className="space-y-2">
                      {commits.map((c) => (
                        <a
                          key={c.sha}
                          href={c.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-white dark:bg-blue-950 border border-slate-200/80 dark:border-blue-800 hover:border-primary-blue/40 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <GitCommitHorizontal className="w-4 h-4 text-primary-blue shrink-0" />
                            <span className="text-sm font-medium text-slate-800 dark:text-blue-100 truncate">
                              {c.commit?.message?.split('\n')[0]}
                            </span>
                          </div>
                          <span className="text-xs font-mono text-slate-400 shrink-0">
                            {formatRelativeTime(c.commit?.author?.date)?.replace('Updated ', '') || c.sha.slice(0, 7)}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Collaborators at the Bottom */}
                <div className="pt-6 border-t border-slate-200 dark:border-blue-800">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-blue-300 mb-1">
                    Collaborators
                  </h4>
                  <p className="text-sm font-semibold text-slate-700 dark:text-blue-100">
                    {(activeProject.collaborators || [profile.name || 'Mithuneesh Kanagaraj']).join(', ')}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </AnimatedPage>
  );
};

export default Projects;
