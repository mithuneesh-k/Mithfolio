import { groq } from 'next-sanity';
import profileFallback from '../content/profile.json';
import educationFallback from '../content/education.json';
import experienceFallback from '../content/experience.json';
import certificationFallback from '../content/certifications.json';
import skillsFallback from '../content/skills.json';
import projectsFallback from '../content/projects.json';
import { sanityClient, sanityConfigured } from './sanity';
import { sanityFetch } from './live';

const CONTENT_QUERY = groq`{
  "settings": *[_type == "siteSettings"][0]{..., "shareImageUrl": shareImage.asset->url},
  "projects": *[_type == "project" && featured == true && defined(slug.current)] | order(sortOrder asc) {
    _id, title, "slug": slug.current, tagline, "description": summary, summary,
        overview, role, team, timeline, status, category, technologies,
        sections[]{heading, body[]{..., _type == "image" => { ..., "url": asset->url }}}, outcomes,
    "image": coverImage.asset->url, "imageAlt": coverImage.alt,
    gallery[]{alt, caption, "url": asset->url}, repositoryUrl, liveUrl, featured,
    sortOrder, seoTitle, seoDescription
  },
  "experience": *[_type == "experience"] | order(sortOrder asc),
  "education": *[_type == "education"] | order(sortOrder asc),
  "certifications": *[_type == "certification"] | order(sortOrder asc),
  "skills": *[_type == "skillGroup"] | order(sortOrder asc)
}`;

const fallbackSettings = {
  ...profileFallback,
  heroHeadline: profileFallback.heroHeadline,
  about: profileFallback.about,
  socialLinks: profileFallback.socialLinks,
};

export const localPortfolioContent = {
  profile: fallbackSettings,
  projects: projectsFallback,
  education: educationFallback,
  experience: experienceFallback,
  certifications: certificationFallback,
  skills: skillsFallback,
};

const toProfile = (settings = {}) => ({
  ...fallbackSettings,
  ...settings,
  firstName: settings.name?.split(' ')[0] || profileFallback.firstName,
  heroHeadline: {
    before: settings.heroBefore || profileFallback.heroHeadline.before,
    emphasis: settings.heroEmphasis || profileFallback.heroHeadline.emphasis,
  },
  about: settings.about?.length
    ? settings.about.map((block) => block.children?.map((child) => child.text || '').join('') || '').filter(Boolean)
    : profileFallback.about,
  socialLinks: { ...profileFallback.socialLinks, ...settings.socialLinks },
  shareImageUrl: settings.shareImageUrl,
});

const toProject = (project) => ({
  ...project,
  id: project.slug || project._id,
  repository: project.repositoryUrl?.split('/').filter(Boolean).at(-1) || project.slug,
  description: project.description || project.summary,
  image: project.image || '/assets/bg.png',
});

const asSkills = (groups) => {
  if (!groups?.length) return skillsFallback;
  return {
    technical: groups.filter((group) => group.category === 'technical').map((group) => ({
      ...group,
      id: group._id,
      skills: (group.skills || []).map((skill) => ({ ...skill, desc: skill.description })),
    })),
    other: groups.filter((group) => group.category === 'other').map((group) => ({
      ...group,
      id: group._id,
      skills: (group.skills || []).map((skill) => ({ ...skill, desc: skill.description })),
    })),
  };
};

export async function getPortfolioContent({ stega } = {}) {
  if (!sanityConfigured) return localPortfolioContent;

  try {
    const { data } = await sanityFetch({
      query: CONTENT_QUERY,
      stega,
      tags: ['portfolio-content', 'projects'],
    });

    return {
      profile: toProfile(data?.settings),
      projects: data?.projects?.length ? data.projects.map(toProject) : projectsFallback,
      education: data?.education?.length ? data.education.map((item) => ({ ...item, id: item._id })) : educationFallback,
      experience: data?.experience?.length ? data.experience.map((item) => ({ ...item, id: item._id })) : experienceFallback,
      certifications: data?.certifications?.length ? data.certifications.map((item) => ({ ...item, id: item._id, org: item.organization, link: item.verificationUrl })) : certificationFallback,
      skills: asSkills(data?.skills),
    };
  } catch (error) {
    console.error('Could not load published portfolio content; using local defaults.', error);
    return localPortfolioContent;
  }
}

export async function getProjectBySlug(slug, { stega } = {}) {
  if (!sanityConfigured) return projectsFallback.find((project) => project.id === slug) || null;
  try {
    const { data: project } = await sanityFetch({
      query: groq`*[_type == "project" && slug.current == $slug][0]{
        _id, title, "slug": slug.current, tagline, summary, overview, role, team,
        timeline, status, category, technologies,
        sections[]{heading, body[]{..., _type == "image" => { ..., "url": asset->url }}}, outcomes,
        "image": coverImage.asset->url, "imageAlt": coverImage.alt,
        gallery[]{alt, caption, "url": asset->url}, repositoryUrl, liveUrl,
        seoTitle, seoDescription
      }`,
      params: { slug },
      stega,
      tags: ['projects', `project:${slug}`],
    });
    if (project) return toProject(project);
  } catch (error) {
    console.error(`Could not load project “${slug}”; using local defaults.`, error);
  }
  return projectsFallback.find((project) => project.id === slug) || null;
}

export async function getProjectSlugs() {
  if (!sanityConfigured) return projectsFallback.map((project) => project.id);
  try {
    const slugs = await sanityClient.fetch(groq`*[_type == "project" && defined(slug.current) && !(_id in path("drafts.**"))].slug.current`);
    return slugs.length ? slugs : projectsFallback.map((project) => project.id);
  } catch {
    return projectsFallback.map((project) => project.id);
  }
}
