const yaml = require("js-yaml");

module.exports = function(eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", contents => yaml.load(contents));

  eleventyConfig.addPassthroughCopy("site.css");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");

  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add(".superpowers/**");

  return {
    dir: {
      input: ".",
      output: "dist",
      includes: "_includes",
      data: "_data"
    },
    htmlTemplateEngine: "njk",
    templateFormats: ["html", "njk"],
    pathPrefix: "/"
  };
};
