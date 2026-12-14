import { defineCollection, type ImageFunction } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';

// Filtering page routes alone would still emit draft images and MDX imports.
function contentFiles(name: string, pattern: string, previewDrafts = false): Loader {
	const files = glob({ base: `./src/content/${name}`, pattern });
	return {
		name,
		async load(context) {
			await files.load(context);
			if (previewDrafts) return;
			for (const [id, entry] of context.store.entries()) {
				if (entry.data.draft) context.store.delete(id);
			}
		},
	};
}

function seoFields(image: ImageFunction) {
	return z.object({
		title: z.string().trim().min(1).optional(),
		description: z.string().trim().min(1).optional(),
		image: image().optional(),
		imageAlt: z.string().trim().min(1).optional(),
	}).optional();
}

const articleDate = z.union([z.date(), z.iso.date()]).pipe(z.coerce.date());

const blog = defineCollection({
	loader: contentFiles('blog', '**/*.{md,mdx}', import.meta.env.DEV),
	schema: ({ image }) => z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1),
		date: articleDate,
		updated: articleDate.optional(),
		tags: z.array(z.string().trim().min(1)).default([]),
		cover: image().optional(),
		coverAlt: z.string().default(''),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
		seo: seoFields(image),
	}).refine(({ date, updated }) => !updated || updated >= date, {
		message: 'The update date must be on or after publication.',
		path: ['updated'],
	}),
});

const projects = defineCollection({
	loader: contentFiles('projects', '**/*.md'),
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
		seo: seoFields(image),
	}),
});

export const collections = { projects, blog };
