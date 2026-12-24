import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blogTags, blogTagPages, tagSlug } from '../src/_lib/blog-tags.js'

const post = (title, tags) => ({ data: { title, tags } })

test('groups tags case-insensitively without counting a post twice', () => {
  const first = post('First', ['AI', 'ai', ' Developer Tools '])
  const second = post('Second', ['Ai', 'Terminal'])
  const groups = blogTags([first, second])

  assert.deepEqual(groups.map(({ name, slug }) => [name, slug]), [
    ['AI', 'ai'], ['Developer Tools', 'developer-tools'], ['Terminal', 'terminal'],
  ])
  assert.deepEqual(groups[0].posts, [first, second])
  assert.equal(tagSlug('Café Tools'), 'cafe-tools')
  assert.deepEqual(blogTags([]), [])
  assert.deepEqual(blogTagPages([]), [])
})

test('rejects ambiguous or unusable tag slugs', () => {
  assert.throws(() => blogTags([post('First', ['Café', 'Cafe'])]), /share the URL slug/)
  assert.throws(() => tagSlug('!!!'), /cannot be converted to a URL/)
})

test('paginates tagged posts in order with stable routes and neighbors', () => {
  const posts = Array.from({ length: 7 }, (_, index) => post(`Post ${index + 1}`, ['AI']))
  const pages = blogTagPages(posts)
  const hrefs = ['/blog/tags/ai/', '/blog/tags/ai/page/2/', '/blog/tags/ai/page/3/']

  assert.deepEqual(pages.map((page) => page.url), hrefs)
  assert.deepEqual(pages.flatMap((page) => page.posts), posts)
  assert.deepEqual(pages.map((page) => page.posts.length), [3, 3, 1])
  assert.deepEqual(pages.map(({ pageNumber, previous, next, total }) =>
    ({ pageNumber, previous, next, total })), [
    { pageNumber: 0, previous: undefined, next: hrefs[1], total: 7 },
    { pageNumber: 1, previous: hrefs[0], next: hrefs[2], total: 7 },
    { pageNumber: 2, previous: hrefs[1], next: undefined, total: 7 },
  ])
  assert.deepEqual(pages[1].hrefs, hrefs)
})
