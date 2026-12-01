export default {
  name: 'education', type: 'document', title: 'Education',
  fields: [
    { name: 'school', type: 'string', title: 'School', validation: (Rule) => Rule.required() },
    { name: 'degree', type: 'string', title: 'Degree / program' },
    { name: 'period', type: 'string', title: 'Dates' },
    { name: 'grade', type: 'string', title: 'Grade (optional)' },
    { name: 'logo', type: 'string', title: 'Timeline icon / emoji' },
    { name: 'details', type: 'text', title: 'Details', rows: 3 },
    { name: 'clubs', type: 'array', title: 'Clubs and activities', of: [{ type: 'string' }] },
    { name: 'sortOrder', type: 'number', title: 'Display order', initialValue: 100 },
  ],
  preview: { select: { title: 'school', subtitle: 'degree' } },
};
