# Patrick Mederitsch’s research website

Astro builds the site as static HTML in `dist/`. Internal links assume hosting at the domain root. No application server or client-side JavaScript is required.

## Local development

Use Node.js 22.23.4 or later and npm. From the project root, run `npm ci` after cloning or changing the lockfile.

| Command | Purpose |
| --- | --- |
| `npm run dev -- --background` | Start the development server and open the printed URL in a browser |
| `npm run dev -- status` | Check the development server address |
| `npm run dev -- stop` | Stop the background development server |
| `npm run build` | Validate project metadata and regenerate the static site |
| `npm run preview -- --background` | Serve the latest build locally |
| `npm run preview -- stop` | Stop the background preview |

## Profile and research

Edit `src/site.ts` for personal details, navigation and social links. The homepage and Research page share the question in `src/data/research.ts`. Edit the motivation and four provisional research directions in that file. Keep completed work in Projects and Publications.

To replace the illustration, add a portrait at `public/portrait.jpg` and set `profile.portrait` to `'/portrait.jpg'` in `src/site.ts`. The image is cropped to the same circle on desktop and mobile. An empty string restores the illustration.

## Projects

1. Copy `src/content/projects/template.md` to `src/content/projects/my-project/index.md`. This creates the URL `/projects/my-project/` once published. Use a unique lowercase folder name with hyphens. A single file such as `my-project.md` also works.
2. Replace the template metadata and text. Keep `draft: true` while writing. Keep the original template as a draft.
3. Set `draft: false` on the copy to preview the page locally or include it in a build. Restore `true` after previewing unfinished work. Both the development server and the production build hide drafts. Drafts must still have valid metadata and Markdown.

The collection schema lives in `src/content.config.ts`.

| Field | Value |
| --- | --- |
| `title`, `description`, `status` | Required nonempty text. Use a short description and a concise development status. |
| `date` | Required publication or development date in `YYYY-MM-DD` format |
| `topics` | Optional list of research topics, such as `[Memory, Continual learning]` |
| `preview`, `previewAlt` | Optional local thumbnail path such as `./preview.png` and its text alternative |
| `githubUrl`, `publicationUrl` | Optional full HTTP or HTTPS links. Omit unused fields. |
| `featured` | Defaults to `false`. Featured entries come first, then each group sorts newest first. The homepage shows the three newest published featured projects under Selected Work, using the same descriptions and optional thumbnails. It hides the section if none qualify. |
| `draft` | Defaults to `false` if omitted. The template explicitly sets it to `true`. |

Write the body in Markdown. Start with `##` headings since the layout supplies the page title. Use Markdown tables for results and fenced code blocks with a language name for syntax highlighting. Use inline TeX such as `$x^2$` or place display math between lines containing only `$$`. Astro’s Sätteri parser and KaTeX produce MathML at build time.

Keep project images alongside the Markdown file. Reference them with `![Description of the figure](./figure.png)`. For an HTML figure with a caption, use `<figure>`, `<img>` and `<figcaption>` with an already public image URL. Everything in `public/` is copied into every build, including unlinked files. Keep unpublished files out of that directory. Draft filtering does not make source files private in a public Git repository.

## Publications

Add one object per verified work to the `publications` array in `src/data/publications.ts`. Use a string for `title`, an ordered array of names for `authors`, a number for `year`, the conference or journal name for `venue`, and the publication category for `type`. Enter `doi` as the identifier without the resolver URL. Omit `paperUrl` or `codeUrl` when unavailable.

The list groups entries by year, newest first, preserving the supplied order within each year. Google Scholar uses the link in `src/site.ts`.

## CV

Edit `src/data/cv.ts`. Add entries to `experience`, `education`, `research` or `achievements` in display order. Each entry requires a `title` and optionally accepts `organization`, `period` and `description` as text. Leave unknown dates out. Empty sections are hidden.

For a downloadable CV, place a public copy without private contact details at `public/cv.pdf` and add `pdf: '/cv.pdf',` to the `cv` object. Remove both the field and the file to withdraw the download.
