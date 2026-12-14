import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { defineDocuments, presentationTool } from 'sanity/presentation';
import { schemaTypes } from './sanity/schemas/index.js';
import { getSiteUrl } from './src/lib/siteUrl.js';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'setupxxxx';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const siteUrl = getSiteUrl();

export default defineConfig({
  name: 'mithfolio',
  title: 'Mithfolio Content Studio',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool(),
    presentationTool({
      previewUrl: {
        initial: siteUrl,
        previewMode: { enable: '/api/draft-mode/enable' },
      },
      allowOrigins: ['http://localhost:*', siteUrl],
      resolve: {
        mainDocuments: defineDocuments([
          { route: '/', filter: '_type == "siteSettings"' },
          { route: '/projects/:slug', filter: '_type == "project" && slug.current == $slug' },
          { route: '/about', type: 'education' },
          { route: '/skills', type: 'skillGroup' },
          { route: '/experience', type: 'experience' },
          { route: '/certificates', type: 'certification' },
        ]),
      },
    }),
  ],
  schema: { types: schemaTypes },
});
