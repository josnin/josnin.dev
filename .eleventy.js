import { blogTags, blogTagPages, tagSlug } from './src/_lib/blog-tags.js'

const getPosts = (collectionApi) =>
  collectionApi.getFilteredByGlob('src/blog/*.md').sort((a, b) => b.date - a.date)

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/css': 'css' })
  eleventyConfig.addPassthroughCopy({ 'src/js': 'js' })
  eleventyConfig.addPassthroughCopy({ 'src/images': 'images' })
  eleventyConfig.addPassthroughCopy({ 'src/favicon.ico': 'favicon.ico' })
  eleventyConfig.addCollection('projects', (collectionApi) =>
    collectionApi.getFilteredByGlob('src/projects/*.md').sort((a, b) => a.data.order - b.data.order),
  )
  eleventyConfig.addCollection('posts', getPosts)
  eleventyConfig.addCollection('blogTags', (collectionApi) => blogTags(getPosts(collectionApi)))
  eleventyConfig.addCollection('blogTagPages', (collectionApi) => blogTagPages(getPosts(collectionApi)))
  eleventyConfig.addFilter('blogTagUrl', (tag) => `/blog/tags/${tagSlug(tag)}/`)
  eleventyConfig.addFilter('projectCategory', (projects, category) =>
    projects.filter((project) => project.data.category === category),
  )
  eleventyConfig.addFilter('dateIso', (date) => new Date(date).toISOString().slice(0, 10))
  eleventyConfig.addFilter('dateDisplay', (date) => new Intl.DateTimeFormat('en', {
    day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(date)))

  return {
    dir: { input: 'src', includes: '_includes', data: '_data', output: '_site' },
    templateFormats: ['md', 'njk'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  }
}
