// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { renderToString } from 'katex';

// Compile TeX into native MathML. No scripts or external fonts are needed in the browser.
export default defineConfig({
	markdown: {
		processor: satteri({
			features: { math: true },
			mdastPlugins: [{
				name: 'mathml',
				inlineMath(node, ctx) {
					ctx.replaceNode(node, { type: 'html', value: renderToString(node.value, { output: 'mathml' }) });
				},
				math(node, ctx) {
					const value = renderToString(node.value, { output: 'mathml', displayMode: true });
					ctx.replaceNode(node, { type: 'html', value });
				},
			}],
		}),
		shikiConfig: { theme: 'github-light' },
	},
});
