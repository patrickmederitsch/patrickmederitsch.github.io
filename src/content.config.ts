import { defineCollection, type ImageFunction } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { blogEnabled } from './site';

// Filtering page routes alone would still emit draft images and MDX imports.
function contentFiles(name: string, enabled = true): Loader {
	const files = glob({ base: `./src/content/${name}`, pattern: '**/*.{md,mdx}' });
	return {
		name,
		async load(context) {
			if (!enabled) {
				context.store.clear();
				return;
			}
			await files.load(context);
			if (import.meta.env.DEV) return;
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
		image: z.union([
			z.string().regex(/^\/images\/(?:[\w-]+\/)*[\w.-]+\.(?:jpe?g|png|webp)$/i),
			image(),
		]).optional(),
		imageAlt: z.string().trim().min(1).optional(),
	}).optional();
}

const articleDate = z.union([z.date(), z.iso.date()]).pipe(z.coerce.date());

const blog = defineCollection({
	loader: contentFiles('blog', blogEnabled),
	schema: ({ image }) => z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1),
		date: articleDate,
		updated: articleDate.optional(),
		bylineNote: z.string().trim().min(1).optional(),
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

const year = z.int().min(1000).max(9999);

const projects = defineCollection({
	loader: contentFiles('projects'),
	schema: ({ image }) => z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1).optional(),
		date: z.coerce.date().optional(),
		startYear: year.optional(),
		endYear: year.optional(),
		status: z.string().trim().min(1).optional(),
		affiliation: z.string().trim().min(1).optional(),
		credits: z.string().trim().min(1).optional(),
		topics: z.array(z.string()).default([]),
		preview: image().optional(),
		previewAlt: z.string().default(''),
		githubUrl: z.httpUrl().optional(),
		publicationUrl: z.httpUrl().optional(),
		pdfUrl: z.union([z.httpUrl(), z.string().regex(/^\/(?!\/)\S+$/)]).optional(),
		pdfLabel: z.string().trim().min(1).optional(),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
		seo: seoFields(image),
	}).refine(data => data.draft || (data.description && data.status && (data.startYear || data.date)), {
		message: 'Published projects require a description, status and startYear or date.',
	}).refine(data => !data.endYear || (data.startYear && data.endYear >= data.startYear), {
		message: 'An end year requires a start year and cannot precede it.',
		path: ['endYear'],
	}),
});

export const collections = { projects, blog };
