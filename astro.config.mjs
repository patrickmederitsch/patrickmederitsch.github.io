// @ts-check
import { satteri, satteriHeadingIdsPlugin } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { renderToString } from 'katex';

// MDX needs element nodes. Treat braces in the TeX annotation as literal text.
/** @param {string} tex */
function math(tex, displayMode = false) {
	const raw = renderToString(tex, { output: 'mathml', displayMode });
	return {
		raw: displayMode ? `<div class="equation" tabindex="0">${raw}</div>` : raw,
		mdxExpressions: false,
	};
}

export default defineConfig({
	site: 'https://patrickmederitsch.com',
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: satteri({
			features: { math: true },
			mdastPlugins: [{
				name: 'mathml',
				inlineMath(node, ctx) {
					ctx.replaceNode(node, math(node.value));
				},
				math(node, ctx) {
					ctx.replaceNode(node, math(node.value, true));
				},
			}],
			hastPlugins: [
				// Assign Astro's IDs before appending links so they match the table of contents.
				satteriHeadingIdsPlugin(),
				{
					name: 'keyboard-scroll',
					element: {
						filter: ['table'],
						visit(node, ctx) {
							ctx.setProperty(node, 'tabIndex', 0);
						},
					},
				},
				{
					name: 'heading-links',
					element: {
						filter: ['h2', 'h3', 'h4', 'h5', 'h6'],
						visit(node, ctx) {
							const id = node.properties.id;
							if (!id || !ctx.fileURL?.pathname.includes('/content/blog/')) return;
							ctx.appendChild(node, {
								type: 'element',
								tagName: 'a',
								properties: {
									href: `#${id}`,
									className: ['permalink'],
									ariaLabel: `Link to ${ctx.textContent(node)}`,
								},
								children: [],
							});
						},
					},
				},
			],
		}),
		shikiConfig: { theme: 'github-light-high-contrast' },
	},
});
