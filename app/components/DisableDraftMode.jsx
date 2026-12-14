'use client';

import { useIsPresentationTool } from 'next-sanity/hooks';

export default function DisableDraftMode() {
  const isPresentationTool = useIsPresentationTool();
  if (isPresentationTool) return null;

  return <a href="/api/draft-mode/disable" className="fixed bottom-4 right-4 z-[1000] rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white shadow-xl">Exit preview</a>;
}
