import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projectFiles = glob({ base: './src/content/projects', pattern: '**/*.md' });

const projects = defineCollection({
	loader: {
		name: 'projects',
		async load(context) {
			await projectFiles.load(context);
			// A route filter alone still lets Astro emit images referenced only by drafts.
			for (const [id, entry] of context.store.entries()) {
				if (entry.data.draft) context.store.delete(id);
			}
		},
	},
	schema: ({ image }) => z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1),
		date: z.coerce.date(),
		status: z.string().trim().min(1),
		topics: z.array(z.string()).default([]),
		preview: image().optional(),
		previewAlt: z.string().default(''),
		githubUrl: z.httpUrl().optional(),
		publicationUrl: z.httpUrl().optional(),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
