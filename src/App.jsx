"use client";

import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ScrollToTop from './components/ScrollToTop';
import PageNav from './components/PageNav';
import InfinityScroll from './components/InfinityScroll';
import { useInfinityMode } from './context/InfinityModeContext';
import { InfinityScrollProvider } from './context/InfinityScrollContext';
import { PortfolioContentProvider } from './context/PortfolioContentContext';
import { siteSections } from './data/siteSections';

function App({ content }) {
  const pathname = usePathname() || '/';
  const { isInfinityMode } = useInfinityMode();
  const activeSection = siteSections.find((section) => section.path === pathname);

  return (
    <PortfolioContentProvider value={content}>
      <CommandPalette />
      {isInfinityMode ? (
        <InfinityScrollProvider>
          <div className="flex flex-col" style={{ height: '100dvh', overflow: 'hidden' }}>
            <Navbar />
            <InfinityScroll initialPath={pathname.startsWith('/projects/') ? '/projects' : pathname} />
          </div>
        </InfinityScrollProvider>
      ) : (
        <>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <AnimatePresence mode="wait">
                {activeSection ? <activeSection.Component key={pathname} /> : <NotFound key={pathname} />}
              </AnimatePresence>
            </main>
            {activeSection && <PageNav />}
            <Footer />
          </div>
        </>
      )}
    </PortfolioContentProvider>
  );
}

function NotFound() {
  return (
    <main className="min-h-[60vh] grid place-items-center px-6 text-center">
      <div><p className="text-primary-blue font-bold uppercase tracking-widest">404</p><h1 className="text-4xl font-bold mt-3">Page not found</h1></div>
    </main>
  );
}

export default App;
