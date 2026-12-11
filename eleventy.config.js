const { feedPlugin } = require("@11ty/eleventy-plugin-rss");

module.exports = (config) => {
  config.addPassthroughCopy('src/assets/img/**/*');
  // If you want also subfolders within img to be copied
  // config.addPassthroughCopy({ 'src/posts/img/**/*': 'assets/img/' });
  config.addPassthroughCopy({ 'src/posts/img/*': 'assets/img/' });

  config.addWatchTarget("src/assets/js/");

  config.addLayoutAlias('default', 'layouts/default.njk');
  config.addLayoutAlias('post', 'layouts/post.njk');

  config.addFilter('readableDate', require('./lib/filters/readableDate'));
  config.addFilter('minifyJs', require('./lib/filters/minifyJs'));

  config.addTransform('minifyHtml', require('./lib/transforms/minifyHtml'));

  config.addCollection('posts', require('./lib/collections/posts'));
  config.addCollection('tagList', require('./lib/collections/tagList'));
  config.addCollection('pagedPosts', require('./lib/collections/pagedPosts'));
  config.addCollection('pagedPostsByTag', require('./lib/collections/pagedPostsByTag'));

  // Footnote plugin for markdown
  const footnote_plugin = require('markdown-it-footnote');
  config.amendLibrary('md', (mdLib) => mdLib.use(footnote_plugin));

  // RSS feed

  config.addPlugin(feedPlugin, {
    type: "atom", // or "rss", "json"
    outputPath: "/feed.xml",
    collection: {
      name: "posts", // iterate over `collections.posts`
      limit: 10,     // 0 means no limit
    },
    metadata: {
      language: "en",
      title: "A Hole in the Ground",
      subtitle: "In a Hole in the Ground there lived a Game Master.",
      base: "https://najahiri.blog",
      author: {
        name: "Daniele Dimonte",
        email: "daniele@dimonte.me", // Optional
      }
    }
  });

  return {
    dir: {
      input: 'src',
      output: '_site'
    },
    // pathPrefix: "/subfolder/",
    templateFormats: ['md', 'njk', 'html'],
    dataTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk'
  };
};
