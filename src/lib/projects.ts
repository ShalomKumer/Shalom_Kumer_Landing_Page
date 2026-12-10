import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/translate';

export interface Project {
  slug: string;
  entry: CollectionEntry<'projects'>;
}

/** Returns one language's systems, sorted by their `order` field. */
export async function getProjects(locale: Locale): Promise<Project[]> {
  const entries = await getCollection('projects', ({ id }) => id.startsWith(`${locale}/`));
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.id.slice(locale.length + 1), entry }));
}

/** Static paths for the system detail pages of one language. */
export async function projectStaticPaths(locale: Locale) {
  const projects = await getProjects(locale);
  return projects.map((project) => ({ params: { slug: project.slug }, props: { project } }));
}
