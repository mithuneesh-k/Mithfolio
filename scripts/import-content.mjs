import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { createClient } from 'next-sanity';

const readJson = (name) => JSON.parse(readFileSync(join(process.cwd(), 'src', 'content', name), 'utf8'));
const profile = readJson('profile.json');
const projects = readJson('projects.json');
const experience = readJson('experience.json');
const education = readJson('education.json');
const certifications = readJson('certifications.json');
const skills = readJson('skills.json');

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN before importing content.');
}

const client = createClient({ projectId, dataset, apiVersion: '2026-07-01', useCdn: false, token });
const documents = [];

documents.push({
  _id: 'siteSettings',
  _type: 'siteSettings',
  siteTitle: `${profile.name} | Portfolio`,
  siteDescription: 'Computer science student building useful software across full-stack development and applied AI.',
  name: profile.name,
  shortName: profile.shortName,
  location: profile.location,
  email: profile.email,
  role: profile.role,
  availability: profile.availability,
  heroBefore: profile.heroHeadline.before,
  heroEmphasis: profile.heroHeadline.emphasis,
  heroSummary: profile.heroSummary,
  about: profile.about.map((text) => ({
    _key: randomUUID(),
    _type: 'block',
    style: 'normal',
    markDefs: [],
    children: [{ _key: randomUUID(), _type: 'span', marks: [], text }],
  })),
  footerSummary: profile.footerSummary,
  githubUsername: profile.githubUsername,
  leetcodeUsername: profile.leetcodeUsername,
  duolingoUsername: profile.duolingoUsername,
  socialLinks: profile.socialLinks,
});

for (const [index, item] of projects.entries()) {
  const publicImagePath = join(process.cwd(), 'public', item.image.replace(/^\//, ''));
  const existing = await client.getDocument(`project-${item.id}`);
  const assetId = existing?.coverImage?.asset?._ref || (await client.assets.upload('image', readFileSync(publicImagePath), { filename: publicImagePath.split(/[\\/]/).at(-1) }))._id;
  const repositoryUrl = `${profile.socialLinks.github}/${item.repository}`;
  documents.push({
    _id: `project-${item.id}`,
    _type: 'project',
    title: item.title,
    slug: { _type: 'slug', current: item.id },
    summary: item.description,
    coverImage: { _type: 'image', asset: { _type: 'reference', _ref: assetId }, alt: `${item.title} project preview` },
    repositoryUrl,
    featured: true,
    sortOrder: (index + 1) * 10,
  });
}

for (const [index, item] of experience.entries()) {
  const { id, ...fields } = item;
  documents.push({ _id: `experience-${id}`, _type: 'experience', ...fields, sortOrder: (index + 1) * 10 });
}
for (const [index, item] of education.entries()) {
  const { id, ...fields } = item;
  documents.push({ _id: `education-${id}`, _type: 'education', ...fields, sortOrder: (index + 1) * 10 });
}
for (const [index, item] of certifications.entries()) {
  documents.push({
    _id: `certification-${item.id}`,
    _type: 'certification',
    title: item.title,
    organization: item.org,
    date: item.date,
    credentialId: item.credentialId || undefined,
    skills: item.skills,
    highlight: item.highlight || undefined,
    verificationUrl: item.link || undefined,
    sortOrder: (index + 1) * 10,
  });
}
for (const category of ['technical', 'other']) {
  for (const [index, group] of skills[category].entries()) {
    documents.push({
      _id: `skill-${group.id}`,
      _type: 'skillGroup',
      title: group.title,
      category,
      icon: group.icon,
      skills: group.skills.map((skill, skillIndex) => ({
        _key: `skill-${skillIndex + 1}`,
        _type: 'skill',
        name: skill.name,
        description: skill.desc,
        icon: skill.icon,
        logo: skill.logo,
      })),
      sortOrder: (index + 1) * 10,
    });
  }
}

for (let i = 0; i < documents.length; i += 50) {
  const transaction = client.transaction();
  for (const document of documents.slice(i, i + 50)) transaction.createOrReplace(document);
  await transaction.commit();
}

console.log(`Imported ${documents.length} documents into ${projectId}/${dataset}.`);
console.log('After confirming the import, revoke the temporary write token.');
