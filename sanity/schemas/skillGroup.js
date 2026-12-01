const skill = {
  name: 'skill', type: 'object', title: 'Skill',
  fields: [
    { name: 'name', type: 'string', title: 'Name', validation: (Rule) => Rule.required() },
    { name: 'description', type: 'string', title: 'Context / evidence' },
    { name: 'icon', type: 'string', title: 'Icon key (optional)' },
    { name: 'logo', type: 'string', title: 'Logo key (optional)' },
    { name: 'projectSlug', type: 'string', title: 'Related project slug (optional)' },
  ],
};

export default {
  name: 'skillGroup', type: 'document', title: 'Skill group',
  fields: [
    { name: 'title', type: 'string', title: 'Group name', validation: (Rule) => Rule.required() },
    { name: 'category', type: 'string', title: 'Section', options: { list: [{ title: 'Technical', value: 'technical' }, { title: 'Other', value: 'other' }] }, validation: (Rule) => Rule.required() },
    { name: 'icon', type: 'string', title: 'Group icon key' },
    { name: 'skills', type: 'array', title: 'Skills', of: [skill] },
    { name: 'sortOrder', type: 'number', title: 'Display order', initialValue: 100 },
  ],
  preview: { select: { title: 'title', subtitle: 'category' } },
};
