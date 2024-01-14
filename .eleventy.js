module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/styles");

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

