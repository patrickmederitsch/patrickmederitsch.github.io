import type { ImageMetadata } from 'astro';
import portrait from './assets/profile.webp';

export const features = {
	blog: false,
};

export const blogEnabled = import.meta.env.DEV || features.blog;

export const profile = {
	name: 'Patrick Mederitsch',
	initials: 'PM',
	title: 'AI Researcher',
	location: 'Vienna, Austria',
	institution: { name: 'TU Wien', url: 'https://www.tuwien.at/en/' },
	blogDescription: 'Technical articles and research notes on artificial intelligence.',
	portrait: portrait as ImageMetadata | undefined,
	socials: [
		{ name: 'GitHub', url: 'https://github.com/patrickmederitsch' },
		{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/patrick-mederitsch-8b50b4250/' },
		{ name: 'Google Scholar', url: 'https://scholar.google.com/citations?user=WKJcOgcAAAAJ&hl=en' },
		{ name: 'X', url: 'https://x.com/mederitsch' },
	],
} as const;

export const sections = [
	{ slug: 'research', title: 'Research' },
	{ slug: 'projects', title: 'Projects' },
	{ slug: 'publications', title: 'Publications' },
	...(blogEnabled ? [{ slug: 'blog', title: 'Blog' }] : []),
	{ slug: 'cv', title: 'CV' },
] as const;
