import { getCollection } from 'astro:content';

export async function publishedProjects() {
	const projects = await getCollection('projects', ({ data }) => !data.draft);
	return projects.sort((a, b) =>
		Number(b.data.featured) - Number(a.data.featured)
		|| b.data.date.getTime() - a.data.date.getTime()
		|| a.id.localeCompare(b.id)
	);
}
