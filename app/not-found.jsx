import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center px-6 text-center">
      <div>
        <p className="text-primary-blue font-bold uppercase tracking-widest">404</p>
        <h1 className="text-4xl font-bold mt-3">Page not found</h1>
        <Link className="btn-primary inline-flex mt-8" href="/">Back to home</Link>
      </div>
    </main>
  );
}
