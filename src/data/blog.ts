import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function publishedPosts() {
	const posts = await getCollection('blog', ({ data }) => !data.draft);
	return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function postUrl(post: Post) {
	return `/blog/${post.id}/`;
}

// Keep punctuation distinct (e.g. C and C++) and avoid path separators.
export function tagSlug(tag: string) {
	return tag.toLowerCase().replace(/\s+/g, '-')
		.replace(/[^a-z0-9-]/gu, (char) => `_${char.codePointAt(0)?.toString(16)}_`);
}

export function tagsFor(posts: Post[]) {
	const names = new Map<string, string>();
	for (const { data } of posts) {
		for (const tag of data.tags) names.set(tagSlug(tag), tag);
	}
	return [...names.values()].sort((a, b) => a.localeCompare(b, 'en'));
}

export function readingTime(post: Post) {
	const text = (post.body ?? '').replace(/^import .*$/gm, '').replace(/<[^>]+>/g, ' ');
	const words = text.match(/\S+/g)?.length ?? 0;
	return `${Math.max(1, Math.ceil(words / 220))} min read`;
}
