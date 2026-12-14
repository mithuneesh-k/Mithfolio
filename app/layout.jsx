import '../src/index.css';
import { draftMode } from 'next/headers';
import { ThemeProvider } from '../src/context/ThemeContext';
import { InfinityModeProvider } from '../src/context/InfinityModeContext';
import { sanityConfigured, sanityReadTokenConfigured } from '../src/lib/sanity';
import { SanityLive } from '../src/lib/live';
import { VisualEditing } from 'next-sanity/visual-editing';
import DisableDraftMode from './components/DisableDraftMode';
import { getSiteUrl } from '../src/lib/siteUrl';

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Mithuneesh Kanagaraj | Portfolio',
  description: 'Computer science student building useful software across full-stack development and applied AI.',
  icons: { icon: '/favicon.png' },
  openGraph: {
    title: 'Mithuneesh Kanagaraj | Portfolio',
    description: 'Selected projects, experience, and work in software engineering and applied AI.',
    type: 'website',
  },
};

export default async function RootLayout({ children }) {
  const isDraftMode = (await draftMode()).isEnabled;
  return (
    <html lang="en">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet" />
        <ThemeProvider>
          <InfinityModeProvider>
            {children}
            {sanityConfigured && sanityReadTokenConfigured && <SanityLive />}
            {isDraftMode && <><VisualEditing /><DisableDraftMode /></>}
          </InfinityModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
