export default {
  name: 'certification', type: 'document', title: 'Certification & award',
  fields: [
    { name: 'title', type: 'string', title: 'Credential', validation: (Rule) => Rule.required() },
    { name: 'organization', type: 'string', title: 'Issuing organization' },
    { name: 'date', type: 'string', title: 'Date earned' },
    { name: 'credentialId', type: 'string', title: 'Credential ID' },
    { name: 'skills', type: 'array', title: 'Related skills', of: [{ type: 'string' }] },
    { name: 'highlight', type: 'string', title: 'Distinction' },
    { name: 'verificationUrl', type: 'url', title: 'Verification link' },
    { name: 'sortOrder', type: 'number', title: 'Display order', initialValue: 100 },
  ],
  preview: { select: { title: 'title', subtitle: 'organization' } },
};
