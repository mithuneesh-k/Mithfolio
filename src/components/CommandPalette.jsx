import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, Copy, Check, Moon, Sun, Github, FolderGit2 } from 'lucide-react';
import { siteSections } from '../data/siteSections';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { useTheme } from '../context/ThemeContext';

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const router = useRouter();
  const { projects, profile } = usePortfolioContent();
  const { isDarkMode, toggleDarkMode } = useTheme();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const items = useMemo(() => {
    const navItems = siteSections.map((s) => ({
      id: `nav-${s.id}`,
      label: s.label,
      group: 'Navigate',
      icon: s.icon,
      action: () => router.push(s.path),
    }));

    const projectItems = (projects || []).map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      subtitle: p.description,
      group: 'Projects',
      icon: FolderGit2,
      action: () => router.push(`/projects/${p.id}`),
    }));

    const quickActions = [
      {
        id: 'act-email',
        label: copied ? 'Email Copied!' : `Copy Email (${profile?.email || ''})`,
        group: 'Actions',
        icon: copied ? Check : Copy,
        keepOpen: true,
        action: () => {
          if (profile?.email && navigator.clipboard) {
            navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }
        },
      },
      {
        id: 'act-theme',
        label: isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Actions',
        icon: isDarkMode ? Sun : Moon,
        action: () => toggleDarkMode(),
      },
      ...(profile?.socialLinks?.github
        ? [
            {
              id: 'act-github',
              label: 'Open GitHub Profile',
              group: 'Actions',
              icon: Github,
              action: () => window.open(profile.socialLinks.github, '_blank', 'noopener,noreferrer'),
            },
          ]
        : []),
    ];

    return [...navItems, ...projectItems, ...quickActions];
  }, [projects, profile, isDarkMode, toggleDarkMode, router, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [items, query]);

  const activeIndex = selectedIndex < filtered.length ? selectedIndex : 0;

  const handleKeyDown = (e) => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = filtered[activeIndex];
      if (item) {
        item.action();
        if (!item.keepOpen) setOpen(false);
      }
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-slate-950/50 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-blue-950 rounded-2xl border border-slate-200 dark:border-blue-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-blue-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to a page, project, or action..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-blue-50 placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-blue-900 text-slate-500 dark:text-blue-300 border border-slate-200 dark:border-blue-800">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">No matching results.</p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.action();
                    if (!item.keepOpen) setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-primary-blue text-white'
                      : 'text-slate-700 dark:text-blue-100 hover:bg-slate-100 dark:hover:bg-blue-900/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.label}</div>
                      {item.subtitle && (
                        <div
                          className={`text-xs truncate ${
                            isSelected ? 'text-white/80' : 'text-slate-400 dark:text-blue-300/70'
                          }`}
                        >
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[10px] font-mono uppercase ${
                        isSelected ? 'text-white/80' : 'text-slate-400'
                      }`}
                    >
                      {item.group}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
