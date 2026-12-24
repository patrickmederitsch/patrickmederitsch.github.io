import { getCollection, type CollectionEntry } from 'astro:content';

function projectDate({ data }: CollectionEntry<'projects'>) {
	return data.date?.getTime() ?? (data.startYear ? Date.UTC(data.startYear, 0) : 0);
}

export async function publishedProjects() {
	const projects = await getCollection('projects', ({ data }) => !data.draft);
	return projects.sort((a, b) =>
		Number(b.data.featured) - Number(a.data.featured)
		|| projectDate(b) - projectDate(a)
		|| a.id.localeCompare(b.id)
	);
}
