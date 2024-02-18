// Don’t forget to `npm install sass`!
const sass = require("sass");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
require('dotenv').config();

module.exports = function(eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPassthroughCopy("src/*.css");  
  eleventyConfig.addPassthroughCopy("src/robots.txt");  
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addTemplateFormats("scss");

   // Add posts collection
   eleventyConfig.addCollection("posts", function(collection) {
    return collection
      .getFilteredByGlob("src/posts/*.md")
      .reverse(); // Reverse the order to display the latest post first
  });


  // Creates the extension for use
  eleventyConfig.addExtension("scss", {
    outputFileExtension: "css", // optional, default: "html"

    // `compile` is called once per .scss file in the input directory
    compile: async function(inputContent) {
      let result = sass.compileString(inputContent);

      // This is the render function, `data` is the full data cascade
      return async (data) => {
        return result.css;
      };
    }
  });

  eleventyConfig.addCollection("tagList", function(collection) {
    const tagSet = new Set();
    collection.getAll().forEach(function(item) {
      if ("tags" in item.data) {
        item.data.tags.forEach(function(tag) {
          tagSet.add(tag);
        });
      }
    });
    return [...tagSet];
  });

  eleventyConfig.addCollection('sitemap', function(collection) {
    return collection.getAll().map(page => ({
      url: page.url,
      changefreq: 'monthly', // Set your preferred changefreq
      priority: 0.8, // Set your preferred priority
    }));
  });

  eleventyConfig.addFilter("postsByTag", function (posts, tagName) {
    return posts.filter((post) => post.data.tags && post.data.tags.includes(tagName));
  });

  eleventyConfig.addFilter("formatDate", function (dateObj) {
    if (!dateObj) return;
    return new Date(dateObj).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  });

  eleventyConfig.addFilter("estimateReadTime", (content) => {
    const wordCount = content.split(/\s+/g).length;

    // Assume an average reading speed of 200 words per minute
    const wordsPerMinute = 200;
    const readingTimeMinutes = Math.ceil(wordCount / wordsPerMinute);

    return `${readingTimeMinutes} min read`;
  });

  return {
    passthroughFileCopy: true,
    markdownTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
  };
};

