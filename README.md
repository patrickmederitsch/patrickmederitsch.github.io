# Patrick Mederitsch’s research website

Astro builds the site as static HTML in `dist/`. Internal links assume hosting at the domain root. Reading and navigation work without JavaScript. Code copying and interactive demonstrations use small scripts on the articles that need them.

## Local development

Use Node.js 24 to match GitHub Actions. The minimum version is 22.23.4. From the project root, run `npm ci` after cloning or changing the lockfile.

| Command | Purpose |
| --- | --- |
| `npm run dev -- --background` | Start the development server and open the printed URL in a browser |
| `npm run dev -- status` | Check the development server address |
| `npm run dev -- stop` | Stop the background development server |
| `npm run check` | Run Astro diagnostics and TypeScript type checks without emitting files |
| `npm run build` | Validate project metadata and regenerate the static site |
| `npm run preview -- --background` | Serve the latest build locally |
| `npm run preview -- stop` | Stop the background preview |

## GitHub Pages deployment

The [deployment workflow](.github/workflows/deploy.yml) runs on pushes to `main` and on manual requests. It follows [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) with separate steps for a clean install from `package-lock.json` and validation. To reproduce the build locally, run `npm ci`, `npm run check` and `npm run build` in order.

The `build` job checks that the homepage, 404 page, robots file and sitemap files exist and contain data. It also checks the RSS feed whenever the blog is built. It uploads only `dist/` as the Pages artifact. The `deploy` job runs after a successful build and upload. Only this job receives Pages and identity token write permissions. It publishes the artifact through the `github-pages` environment. Runs share a concurrency group so an active deployment can finish before the next run starts.

### Enable Pages and publish the first build

1. In [Settings → Pages](https://github.com/patrickmederitsch/patrickmederitsch.github.io/settings/pages), under **Build and deployment**, set **Source** to **GitHub Actions**. Leave **Custom domain** empty. The repository already contains the workflow, so skip the suggested starter workflows.
2. Review and push the workflow, `package.json`, `package-lock.json` and README changes to `main` when ready. If the workflow is already on `main`, start a manual run.
3. Open [Actions → Deploy to GitHub Pages](https://github.com/patrickmederitsch/patrickmederitsch.github.io/actions/workflows/deploy.yml). After both jobs succeed, follow the deployment URL and check [patrickmederitsch.github.io](https://patrickmederitsch.github.io/).

This personal site uses the domain root. Keep Astro's default base path `/` and static output directory `dist/`. Navigation and page assets use root-relative paths. The canonical URLs, social metadata, feed discovery, RSS links and sitemap references use `https://patrickmederitsch.com` by design. Until that domain is connected, inspect the files directly on the initial host at `/sitemap-index.xml`, `/robots.txt` and, when the blog is enabled, `/rss.xml`. External services following the canonical domain may be unable to fetch them during this period.

### Manual runs and logs

Once the workflow is on the default branch, open **Actions → Deploy to GitHub Pages → Run workflow**, select `main`, then click **Run workflow**. This publishes the selected revision. For [run logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs), open the run for the relevant commit, choose **build** or **deploy** and expand the step you want to inspect.

### Troubleshooting

| Symptom | What to check |
| --- | --- |
| No run or manual button | Check that the workflow is on the default branch and Actions is enabled. Automatic runs require a push to `main`. [Manual runs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) require write access. |
| `npm ci` fails | Check the first npm error. If dependencies changed, run `npm install` locally with Node.js 24, review both package files and repeat `npm ci`. |
| Check or build fails | Reproduce the failing command locally. Check the reported file, frontmatter, date formats and exact capitalization of image paths on Linux. A failed build skips deployment. |
| Missing output | Check that Astro still emits static files in `dist/` and that the sitemap integration is enabled. If the blog is enabled, check the RSS route too. |
| Deployment denied or waiting | Verify the Pages source, the workflow's `pages: write` and `id-token: write` permissions and any approval or branch rules on the `github-pages` environment. |
| Site or assets return 404 | Check the deployed commit and URL in the run summary. Open the domain root without a repository prefix. Confirm `dist/index.html` and `dist/_astro/` exist after building. |

## Profile and research

Edit `src/site.ts` for personal details, navigation and social links. The homepage and Research page share the question in `src/data/research.ts`. Edit the motivation and four provisional research directions in that file. Keep completed work in Projects and Publications.

To change the portrait, replace `src/assets/profile.webp` or update the image import in `src/site.ts`. Astro generates several sizes from this file and reserves space for the circular crop. To use the illustration, remove the import and set `portrait: undefined as ImageMetadata | undefined`. The original JPEG in `originals/` stays outside the production build.

## Search and social previews

The `site` setting in `astro.config.mjs` defines the canonical origin, `https://patrickmederitsch.com`. It also applies to local builds. For a new static page, pass a unique `title` and `description` to `SiteLayout`. The homepage uses the name and professional title from `src/site.ts`.

`src/components/Metadata.astro` generates canonical URLs, Open Graph and X cards, feed discovery and JSON-LD. The Person and WebSite records use the shared profile. Published articles also get BlogPosting data with the author, publication date and any revision date. Edit `profile.blogDescription` to change the description shared by the blog index and RSS channel.

### Override an article or project

By default, the layout uses the entry's title and description. For a custom search or sharing preview, add any of these optional fields under `seo` in the same Markdown or MDX frontmatter.

```yaml
seo:
  title: "Short title for search and sharing"
  description: "A concise summary for readers who see this link."
  image: ./social.png
  imageAlt: "Describe the contents of the preview image"
```

The browser title includes the author's name. Article titles on LinkedIn and X omit that suffix. Overrides leave the visible heading, list entries and RSS summary unchanged.

Use a relative path for an image beside the entry. For a stable public URL, place the file in `public/images/og/` and set `seo.image` to a path such as `/images/og/phylogenetic-refinement-v1.jpg`. The build reads the image dimensions and format. Supply descriptive `seo.imageAlt` text and use a new filename when replacing cached artwork. Files in `public/` are published even when the article is a draft.

The preview uses `seo.image` first, then the article's `cover` or project's `preview` when no override is set. Use PNG, JPEG or WebP. Missing or unsupported preview formats fall back to `public/images/social.png`. A path to a nonexistent local file fails validation at build time.

The default 1200 × 630 PNG includes the portrait, name, role, location and domain. Replace it manually when those change. Keep the same dimensions or update the defaults in `Metadata.astro`. The PM. icons are `public/favicon.svg` and `public/favicon.ico`.

### Check a production build

1. Run `npm run build` and `npm run preview -- --background`. Open the printed address. Inspect page source for the canonical URL, preview image, description and structured data.
2. Visit `/robots.txt`, `/sitemap-index.xml` and `/sitemap-0.xml`. When the blog is enabled, check `/rss.xml` as well. The sitemap and feed exclude drafts. Check that an unknown path serves the custom `404.html` with a working home link.
3. Check small and large screens. Use Tab and Enter to test the skip link and navigation. Check focus indicators and try scrolling wide tables and equations with the arrow keys. Test any interactive examples with a keyboard and respect reduced-motion preferences when adding motion.

## Blog

Set `features.blog` in `src/site.ts` to `true` and rebuild to enable the blog in production. Setting it to `false` hides the navigation item and Recent Writing, removes RSS discovery and excludes the feed, article, overview and tag routes from the build and sitemap. Avoid linking to these routes from public content while the blog is disabled.

The development server always enables the blog. Use `npm run dev -- --background` to write and preview articles. The preview server serves the last production build and respects the flag.

### Create and preview an article

Create one file at `src/content/blog/my-article.md`. The filename becomes `/blog/my-article/`. For a post with several assets, `src/content/blog/my-article/index.md` gives the same URL. Use a unique lowercase path with hyphens and reserve `tags/` for the topic pages.

```markdown
---
title: "Replace with the article title"
description: "Summarize the article in a sentence."
date: 2026-12-14
tags: [Machine learning, Probability]
draft: true
---

Write the introduction here.

## First section

Add the explanation here.
```

Run `npm run dev -- --background` and append `/blog/my-article/` to the printed address. Drafts are available by direct URL in development. They stay out of listings, topic pages, Recent Writing, previous and next links, and RSS. Visit `/blog/softmax/` to try the educational draft in `src/content/blog/softmax.mdx`.

### Publish and organize

With `features.blog` enabled, replace the example date, set `draft: false`, run `npm run build`, then use `npm run preview -- --background` to review the static site. This only builds a local copy. No manual index, homepage or feed edits are needed.

| Field | How to use it |
| --- | --- |
| `title`, `description`, `date` | Required. Use a publication date in `YYYY-MM-DD` format. Dates are displayed in UTC. |
| `updated` | Optional revision date on or after publication. It does not change the publication order. |
| `tags` | Optional list of topics. Use consistent spelling. Each topic gets a static filter page, e.g. `/blog/tags/machine-learning/`. |
| `cover`, `coverAlt` | Optional image relative to the article, e.g. `./cover.webp`, and its text alternative. |
| `featured` | Defaults to `false`. Marks a post as featured in the blog list without changing chronological order. |
| `draft` | Set to `true` while writing. Omitting it publishes the article on the next blog-enabled build, even with a future date. |

The three newest published articles appear under Recent Writing. The feed at `/rss.xml` includes all published summaries and canonical links. Keep draft assets next to their source files. Anything in `public/` is always copied, and draft status does not hide files in a public Git repository.

### Write technical content

The layout supplies the title. Use `##` and `###` headings for the automatic table of contents and permalink targets. Reading time is an estimate based on 220 words per minute.

- Use inline math such as `$x^2$` or put display math between lines containing only `$$`. KaTeX renders MathML at build time.
- Use fenced code blocks with a language such as `python`, `js` or `rust` for highlighting and a copy button. On browsers that deny clipboard access, the button selects the code for manual copying.
- Use Markdown tables, `>` for quotations, and ordinary links for scientific references. Add a footnote with `[^note]` and define it with `[^note]: Footnote text.` on a separate line.
- Use `![Text alternative](./plot.png)` for a local image. To include a caption in Markdown, use a standard HTML `<figure>` with `<img>` and `<figcaption>` for an already public image. For a local, article-specific captioned image use the MDX example below.

````markdown
$$
p_i = \frac{\exp(z_i)}{\sum_j \exp(z_j)}
$$

```python
from math import exp
print(exp(0))
```
````

### Embed components with MDX

Use `.mdx` with the same frontmatter when the article needs components. Put imports below the frontmatter, and adjust paths for nested articles. This example assumes a file directly under `src/content/blog/`.

```mdx
import { Image } from 'astro:assets';
import plot from './plot.png';
import Softmax from '../../components/demos/Softmax.astro';

<figure>
  <Image src={plot} alt="Describe the trend or comparison shown" />
  <figcaption>Explain the figure here.</figcaption>
</figure>

<Softmax logits={[2, 1, 0]} temperature={1} />
```

The softmax demonstration accepts at least two finite logits and a temperature from 0.1 to 5 in steps of 0.1. Each instance has its own controls. For another visualization, create an Astro component in `src/components/demos/`, render its initial state in HTML or SVG and keep its client script in that component. Import it only in the MDX articles that use it.

## Projects

### Create and preview

1. Create `src/content/projects/my-project.md` or `src/content/projects/my-project/index.mdx`. Use a unique lowercase slug with hyphens. Both Markdown and MDX support single files and folders.
2. Start with a `title` and `draft: true` in the frontmatter. The layout supplies the page title. Add any relevant `##` sections in any order and remove unused headings. No body sections are required.
3. Run `npm run dev -- --background` and open `/projects/my-project/` on the printed server address. Drafts are available by direct URL only. They stay out of listings, Selected Work, CV links, the sitemap and production output.

See `action-field-learning.md` for a published example with linked thesis figures. The remaining drafts are available locally at `/projects/the-turing-game/` and `/projects/llm-from-scratch/`. The generic `template.md` is also available to copy. Replace its example metadata and keep the original as a draft.

### Metadata and publishing

The schema in `src/content.config.ts` checks the following frontmatter fields.

| Field | Usage |
| --- | --- |
| `title`, `description`, `status` | All three are required for publication. Only the title is required for a draft. |
| `startYear`, `endYear` | Use four-digit numbers. Omit the end year if unknown or ongoing. It cannot precede the start year. |
| `date` | Existing projects can keep a full development date in `YYYY-MM-DD` format instead of `startYear`. |
| `affiliation`, `topics` | Optional institution name and list of research topics. |
| `credits` | Optional attribution shown in place of the summary on the detail page. Listings and search previews still use the description. |
| `preview`, `previewAlt` | Optional thumbnail path relative to the entry, such as `./preview.png`, and its text alternative. |
| `githubUrl`, `publicationUrl` | Optional full HTTP or HTTPS links to the repository and publication. |
| `pdfUrl`, `pdfLabel` | Optional full HTTP or HTTPS URL or a site path such as `/publications/filename.pdf` for a file in `public/publications/`. The link label defaults to “PDF”. |
| `featured` | Defaults to `false`. Featured projects appear first. Within each group, projects sort newest first by date or start year. Selected Work shows up to three published featured projects automatically. |
| `draft` | Set to `true` while writing. Omitting it defaults to `false`. |

When ready, supply the description, status and start year or date. Set `draft: false`, run `npm run check` and `npm run build`, then use `npm run preview -- --background` to inspect the output. Resource links appear on the project page and in listings. Omit unavailable links.

### Figures and technical content

Keep figures beside the entry. In Markdown use `![Description of the figure](./figure.png)`. For a captioned local image, use an MDX file with an import after the frontmatter.

```mdx
import { Image } from 'astro:assets';
import figure from './figure.png';

<figure>
  <a href={figure.src}>
    <Image src={figure} alt="Describe the information in the figure" />
  </a>
  <figcaption>Explain how to read the figure here.</figcaption>
</figure>
```

For an expandable project figure, wrap the image in a link to the original file as shown above. In Markdown, use the same HTML structure with a public image path in both `href` and `src`. The link opens the original directly without JavaScript. With JavaScript, Enter opens the dialog, Left and Right switch figures, and Escape returns focus to the original link.

Project pages share the article styles for figures, tables, highlighted code and equations. Use fenced code blocks with a language name, inline TeX such as `$x^2$` or display math between lines containing only `$$`. These features work independently of the blog flag.

Everything in `public/` is copied into every build. Keep unpublished files out of that directory. Draft filtering does not make source files private in a public Git repository.

## Publications

Add one object per verified work to the `publications` array in `src/data/publications.ts`. Use a string for `title`, an ordered array of names for `authors`, a number for `year`, the conference or journal name for `venue`, and the publication category for `type`. Names matching `profile.name` appear in bold.

For a work presented at multiple venues, keep one `title` and `authors` list. Put `venue`, `year`, `type` and any links or citation inside each item of a nonempty `venues` array. The list sorts venues newest first and groups the work under its latest year. An optional `authorNote` on a venue records a difference in author credits. See “The Turing Game” for an example.

All links and citations are optional. Omit fields when the information is unavailable.

| Field | Usage |
| --- | --- |
| `doi` | Enter the identifier without the resolver URL. |
| `paperUrl`, `paperLabel` | The link defaults to “Paper”. Set a custom label such as “Proceedings”, “Thesis” or “Poster”. |
| `pdfUrl` | Link directly to a PDF. For files in `public/publications/`, use a path starting with `/publications/`. |
| `codeUrl` | Link to the code repository. |
| `bibtex` | Supply the verified citation as a string. Use a multiline template literal to preserve line breaks. Readers can expand “BibTeX” to view and select the text. |

The list groups entries by year, newest first, preserving the supplied order within each year. Google Scholar uses the link in `src/site.ts`.

## CV

Edit `src/data/cv.ts`. Add entries to `experience`, `education`, `research` or `achievements` in display order. Keep professional roles in descending order of start date. Each entry requires a `title` and optionally accepts `organization`, `period` and `description` as text. Leave unknown dates out. Empty sections are hidden.

Set an entry's optional `projectId` to the project path between `/projects/` and the trailing slash. The CV uses the project's title as the link text and skips missing or draft projects. Edit `technicalSkills` to add or change a `category` and its list of `skills`.

Keep private originals in the local, Git-ignored `private/` directory. Only put a public PDF in `public/documents/` after removing private contact details, including embedded links. Set `cv.pdf` to its root-relative URL. The download link appears when the file exists and is nonempty. To withdraw it, remove both the field and the public file.
