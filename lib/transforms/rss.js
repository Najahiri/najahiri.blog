const { feedPlugin } = require("@11ty/eleventy-plugin-rss");

module.exports = function (eleventyConfig) {
	eleventyConfig.addPlugin(feedPlugin, {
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
};