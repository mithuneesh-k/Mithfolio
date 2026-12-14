export default {
  name: 'experience', type: 'document', title: 'Experience',
  fields: [
    { name: 'role', type: 'string', title: 'Role', validation: (Rule) => Rule.required() },
    { name: 'company', type: 'string', title: 'Organization', validation: (Rule) => Rule.required() },
    { name: 'period', type: 'string', title: 'Dates' },
    { name: 'location', type: 'string', title: 'Location / work style' },
    { name: 'description', type: 'text', title: 'Description', rows: 4 },
    { name: 'skills', type: 'array', title: 'Skills used', of: [{ type: 'string' }] },
    { name: 'logo', type: 'string', title: 'Initials / organization mark' },
    { name: 'sortOrder', type: 'number', title: 'Display order', initialValue: 100 },
  ],
  preview: { select: { title: 'role', subtitle: 'company' } },
};
