import StudioClient from './StudioClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Content Studio | Mithfolio',
  referrer: 'same-origin',
  robots: 'noindex',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-950 px-6 text-white">
        <div className="max-w-xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">Mithfolio Studio</p>
          <h1 className="mt-4 text-3xl font-bold">Connect your Sanity project</h1>
          <p className="mt-4 leading-relaxed text-slate-300">Create your account and project, then add its project ID and dataset to the local environment file and Vercel settings. Studio sign-in is handled by Sanity; there is no client-side password.</p>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
