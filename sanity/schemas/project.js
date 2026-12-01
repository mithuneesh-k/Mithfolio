const portableText = {
  type: 'array',
  of: [
    { type: 'block' },
    { type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }, { name: 'caption', type: 'string', title: 'Caption' }] },
  ],
};

const caseStudySection = {
  name: 'caseStudySection',
  type: 'object',
  title: 'Case study section',
  fields: [
    { name: 'heading', type: 'string', title: 'Heading', validation: (Rule) => Rule.required() },
    { name: 'body', ...portableText, title: 'Section content' },
  ],
  preview: { select: { title: 'heading' } },
};

const galleryItem = {
  name: 'galleryItem',
  type: 'image',
  title: 'Screenshot',
  options: { hotspot: true },
  fields: [
    { name: 'alt', type: 'string', title: 'Alt text', validation: (Rule) => Rule.required() },
    { name: 'caption', type: 'string', title: 'Caption' },
  ],
};

export default {
  name: 'project',
  type: 'document',
  title: 'Project',
  groups: [
    { name: 'story', title: 'Case study', default: true },
    { name: 'links', title: 'Links & media' },
    { name: 'settings', title: 'Publishing & SEO' },
  ],
  fields: [
    { name: 'title', type: 'string', title: 'Project name', group: 'story', validation: (Rule) => Rule.required().max(80) },
    { name: 'slug', type: 'slug', title: 'URL slug', group: 'settings', options: { source: 'title', maxLength: 80 }, validation: (Rule) => Rule.required() },
    { name: 'tagline', type: 'string', title: 'Short hook', group: 'story', validation: (Rule) => Rule.max(140) },
    { name: 'summary', type: 'text', title: 'Card summary', group: 'story', rows: 3, validation: (Rule) => Rule.required().max(240) },
    { name: 'overview', type: 'array', title: 'Overview', group: 'story', of: [{ type: 'block' }] },
    { name: 'role', type: 'string', title: 'Your role', group: 'story' },
    { name: 'team', type: 'string', title: 'Team / collaborators', group: 'story' },
    { name: 'timeline', type: 'string', title: 'Timeline', group: 'story' },
    { name: 'status', type: 'string', title: 'Project status', group: 'story', options: { list: ['In progress', 'Completed', 'Maintained', 'Archived'] } },
    { name: 'category', type: 'string', title: 'Category', group: 'story' },
    { name: 'technologies', type: 'array', title: 'Technologies', group: 'story', of: [{ type: 'string' }] },
    { name: 'sections', type: 'array', title: 'Case study sections', group: 'story', of: [caseStudySection] },
    { name: 'outcomes', type: 'array', title: 'Outcomes (only verifiable claims)', group: 'story', of: [{ type: 'string' }] },
    { name: 'coverImage', type: 'image', title: 'Cover image', group: 'links', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text', validation: (Rule) => Rule.required() }] },
    { name: 'gallery', type: 'array', title: 'Screenshots & media', group: 'links', of: [galleryItem] },
    { name: 'repositoryUrl', type: 'url', title: 'Source repository', group: 'links' },
    { name: 'liveUrl', type: 'url', title: 'Live demo', group: 'links' },
    { name: 'featured', type: 'boolean', title: 'Feature on projects page', group: 'settings', initialValue: false },
    { name: 'sortOrder', type: 'number', title: 'Display order', group: 'settings', initialValue: 100 },
    { name: 'seoTitle', type: 'string', title: 'Search title', group: 'settings', validation: (Rule) => Rule.max(60) },
    { name: 'seoDescription', type: 'text', title: 'Search description', group: 'settings', rows: 2, validation: (Rule) => Rule.max(160) },
  ],
  preview: { select: { title: 'title', subtitle: 'tagline', media: 'coverImage' } },
};
