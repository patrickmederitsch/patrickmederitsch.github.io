import type { MarkdownInstance, MDXInstance } from 'astro';
import { render, type CollectionEntry } from 'astro:content';
import { features } from '../site';

type Entry = CollectionEntry<'projects'> | CollectionEntry<'blog'>;
type Preview = MarkdownInstance<Entry['data']> | MDXInstance<Entry['data']>;

// A production build can remove unpublished files from Astro's import map
// while the dev server is running. Load their source modules directly in dev.
const previews = import.meta.env.DEV
	? import.meta.glob<Preview>('/src/content/{blog,projects}/**/*.{md,mdx}')
	: {};

export async function renderEntry(entry: Entry) {
	if (import.meta.env.DEV && (entry.data.draft || (entry.collection === 'blog' && !features.blog))) {
		const preview = await previews[`/${entry.filePath}`]();
		return { Content: preview.Content, headings: preview.getHeadings() };
	}
	return render(entry);
}
