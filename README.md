# A Hole in the Ground

Source of [najahiri.blog](https://najahiri.blog), an RPG blog built with [Eleventy 3](https://www.11ty.dev/) and [Tailwind CSS 4](https://tailwindcss.com/).

## Commands

| Command | Does |
|---|---|
| `npm install` | Install dependencies |
| `npm run serve` | Dev server with live reload at `http://localhost:8080/` |
| `npm run build` | Production build into `_site/` (HTML, CSS and JS minified) |
| `npm run new-post` | Create a new post draft |
| `npm update` | Update packages |

`npm audit` reports a moderate issue in `postcss-selector-parser`, pulled in by `@tailwindcss/typography`. It only runs at build time, so it is harmless here. Don't run `npm audit fix --force`: it downgrades the typography plugin to a version without Tailwind 4 support.

## Structure

- `src/posts/`: posts in Markdown; their images go in `src/posts/img/` and are served from `/assets/img/`
- `src/_data/site.js`: title, description, keywords, URL, posts per page
- `src/_data/menu.json`: header menu (About, Tags, RSS Feed)
- `src/_includes/`: layouts, partials, SVG icons
- `src/assets/`: CSS (Tailwind + typography plugin), JS (search, image zoom), site images
- `src/misc/`: sitemap, `robots.txt`, search index (`index.json`)
- `lib/`: Eleventy collections, filters and transforms
- `eleventy.config.js`: Eleventy setup and Atom feed (`/feed.xml`, last 10 posts)

Features: paginated home (6 posts per page), tag pages, client-side search, click-to-enlarge images, Markdown footnotes. Disqus comments are built in but off; set `disqusShortname` in `site.js` to enable them.

## New Post

1. Run `npm run new-post`. It creates `src/posts/<N>. RENAME_ME.md`, with the next number, the current date and every tag already in use.
2. Rename the file, keeping the number prefix (e.g. `7. my-new-post.md`). The filename becomes the URL (`/7. my-new-post/`).
3. Fill in the front matter:
   - `title`, `description`: replace the placeholders.
   - `thumb`: a filename from `src/posts/img/` (e.g. `"dirt-road.jpg"`) or a full `https://` URL. Thumbnails are about 950×500 px.
   - `tags`: remove the ones that don't apply.
   - `date`: change it if needed.

   No `layout` is needed: `src/posts/posts.11tydata.js` applies the `post` layout.
4. Write the post (footnotes with `[^1]` work) and preview with `npm run serve`.

## Credits

Based on [11ty-vredeburg](https://github.com/KeithCharlieTaylor/11ty-vredeburg) by Dafiul Haq, MIT License.
