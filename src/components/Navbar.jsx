import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Infinity as InfinityIcon, Moon, Sun } from 'lucide-react';
import { useInfinityMode } from '../context/InfinityModeContext';
import { useInfinityScroll } from '../context/InfinityScrollContext';
import { useTheme } from '../context/ThemeContext';
import { siteSections, navGroups } from '../data/siteSections';
import { usePortfolioContent } from '../context/PortfolioContentContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null); // 'on' | 'off' | null
  const pathname = usePathname();
  const { profile } = usePortfolioContent();
  const { isInfinityMode, toggleInfinityMode } = useInfinityMode();
  const { activeIdx } = useInfinityScroll();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const handleToggle = () => {
    toggleInfinityMode();
    setToast(isInfinityMode ? 'off' : 'on');
  };

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const isPathActive = (path) =>
    pathname === path || (path === '/projects' && pathname.startsWith('/projects/'));

  const isGroupActive = (group) => {
    if (isInfinityMode) {
      const currentId = siteSections[activeIdx]?.id;
      if (group.children) return group.children.some((c) => c.id === currentId);
      return group.id === currentId;
    }
    if (group.children) return group.children.some((c) => isPathActive(c.path));
    return isPathActive(group.path);
  };

  const activeGroup = navGroups.find((g) => isGroupActive(g));

  return (
    <>
      <nav className="bg-primary-blue dark:bg-blue-950/95 dark:backdrop-blur-xl shadow-lg sticky top-0 z-50 py-4 transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-white group flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <span className="text-white text-lg leading-none mt-[-2px]">{profile.shortName[0]}</span>
              </div>
              <span className="hidden sm:block">{profile.shortName} <span className="text-white/60 inline-block group-hover:translate-x-1 transition-transform">.</span></span>
            </Link>

            {/* Desktop Nav - Clean Minimal Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navGroups.map((group) => {
                const active = isGroupActive(group);
                return (
                  <Link
                    key={group.id}
                    href={group.path}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-white/15 text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {group.label}
                  </Link>
                );
              })}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/15 focus:outline-none"
              >
                {isDarkMode ? (
                  <Moon className="w-5 h-5 transition-transform duration-300 hover:rotate-12" />
                ) : (
                  <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-90" />
                )}
              </button>

              {/* Infinity Mode Button */}
              <button
                onClick={handleToggle}
                aria-label={isInfinityMode ? 'Disable Infinity Mode' : 'Enable Infinity Mode'}
                className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isInfinityMode
                    ? 'bg-white text-primary-blue shadow-[0_0_15px_rgba(255,255,255,0.4)]'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/15'
                }`}
              >
                {isInfinityMode && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-blue-400 border border-white animate-pulse" />
                )}
                <InfinityIcon className={`w-5 h-5 transition-transform duration-300 ${isInfinityMode ? 'scale-110' : ''}`} />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden p-2 text-white/80 hover:text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/15 transition-all focus:outline-none"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Sub-tabs bar for grouped sections */}
          {activeGroup?.children && (
            <div className="hidden lg:flex justify-center mt-3 pt-2.5 border-t border-white/10">
              <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white/5 border border-white/10">
                {activeGroup.children.map((sub) => {
                  const subActive = isInfinityMode
                    ? siteSections[activeIdx]?.id === sub.id
                    : isPathActive(sub.path);
                  const SubIcon = sub.icon;
                  return (
                    <Link
                      key={sub.id}
                      href={sub.path}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                        subActive
                          ? 'bg-white/20 text-white shadow-sm'
                          : 'text-white/65 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <SubIcon className="w-3.5 h-3.5" />
                      <span>{sub.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Mobile Nav Dropdown */}
          <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
            <div className="flex flex-col gap-2 p-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
              {siteSections.map((link, index) => {
                const active = isInfinityMode ? activeIdx === index : isPathActive(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.id}
                    href={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-tight transition-all duration-200 ${
                      active
                        ? 'bg-white text-primary-blue shadow-sm'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'text-primary-blue' : 'text-white/50'}`} />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Toast notification */}
      <div
        className="fixed top-24 right-4 z-[200] pointer-events-none"
        style={{
          opacity: toast ? 1 : 0,
          transform: toast ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(0.95)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-4 py-3 rounded-full shadow-2xl border border-white/10">
          <InfinityIcon className="w-4 h-4 text-blue-400" />
          {toast === 'on' ? 'Infinity Mode On' : 'Infinity Mode Off'}
        </div>
      </div>
    </>
  );
};

export default Navbar;
