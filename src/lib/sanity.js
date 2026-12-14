import { createClient } from 'next-sanity';

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const sanityConfigured = Boolean(sanityProjectId);
export const sanityReadTokenConfigured = Boolean(process.env.SANITY_API_READ_TOKEN);

export const sanityClient = createClient({
  projectId: sanityProjectId || 'setupxxxx',
  dataset: sanityDataset,
  apiVersion: '2026-07-01',
  useCdn: true,
  stega: {
    studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/studio`,
  },
});
