import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { postUrl, publishedPosts } from '../data/blog';
import { profile } from '../site';

export const GET: APIRoute = async ({ site }) => {
	const posts = await publishedPosts();
	return rss({
		site: site!,
		title: `${profile.name} — Blog`,
		description: 'Technical articles and research notes on artificial intelligence.',
		items: posts.map(post => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: postUrl(post),
			categories: post.data.tags,
		})),
	});
};
