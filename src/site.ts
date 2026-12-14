export const profile = {
	name: 'Patrick Mederitsch',
	initials: 'PM',
	title: 'AI Researcher',
	location: 'Vienna, Austria',
	institution: { name: 'TU Wien', url: 'https://www.tuwien.at/en/' },
	// Set this to a public image path, e.g. '/portrait.jpg', when a portrait is available.
	portrait: '/images/profile.webp',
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
	{ slug: 'blog', title: 'Blog' },
	{ slug: 'cv', title: 'CV' },
] as const;
