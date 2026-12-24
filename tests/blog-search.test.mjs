import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initBlogSearch, searchPosts } from '../src/js/blog-search.js'

const posts = [
  { title: 'Café notes', description: 'Developer tools', tags: ['AI'], content: 'Review every command', url: '/blog/cafe/', date: '2026-01-01', displayDate: '01 Jan 2026' },
  { title: 'Static sites', description: 'A guide', tags: ['Web'], content: 'Build your blog', url: '/blog/static/', date: '2025-01-01', displayDate: '01 Jan 2025' },
]

test('searches notes by title, description, tag, and content', () => {
  assert.deepEqual(searchPosts(posts, ' CAFe command '), [posts[0]])
  assert.deepEqual(searchPosts(posts, 'ai developer'), [posts[0]])
  assert.deepEqual(searchPosts(posts, 'blog'), [posts[1]])
  assert.deepEqual(searchPosts(posts, 'cafe blog'), [])
  assert.deepEqual(searchPosts(posts, '  '), [])
})

class Element {
  constructor() {
    this.children = []
    this.listeners = {}
    this.hidden = false
    this.value = ''
  }
  append(...children) { this.children.push(...children) }
  replaceChildren(...children) { this.children = children }
  addEventListener(type, listener) { this.listeners[type] = listener }
}

function makeSearch() {
  const input = new Element()
  const form = new Element()
  form.querySelector = () => input
  const status = new Element()
  const results = new Element()
  const controls = new Element()
  const archive = new Element()
  const output = new Element()
  controls.hidden = true
  output.hidden = true
  const root = new Element()
  root.querySelector = (selector) => ({
    form, '[data-search-status]': status, '[data-search-results]': results,
    '[data-search-controls]': controls, '[data-blog-archive]': archive, '[data-search-output]': output,
  })[selector]
  return { root, input, form, status, results, controls, archive, output }
}

test('searches the full archive, restores it when cleared, and handles failures', async (t) => {
  const previous = { document: globalThis.document, window: globalThis.window, fetch: globalThis.fetch }
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key]
      else globalThis[key] = value
    }
  })

  globalThis.document = { createElement: () => new Element() }
  const location = { href: 'https://example.test/blog/page/2/' }
  const listeners = {}
  globalThis.window = {
    location,
    history: { replaceState: (_, __, url) => { location.href = url.href } },
    addEventListener: (type, listener) => { listeners[type] = listener },
  }
  let resolveFetch
  let calls = 0
  globalThis.fetch = () => {
    calls++
    return new Promise((resolve) => { resolveFetch = resolve })
  }

  const search = makeSearch()
  initBlogSearch(search.root)
  assert.equal(search.controls.hidden, false)
  assert.equal(search.archive.hidden, false)
  assert.equal(search.output.hidden, true)
  search.input.value = 'cafe'
  const first = search.input.listeners.input()
  search.input.value = 'blog'
  const second = search.input.listeners.input()
  assert.equal(calls, 1)
  resolveFetch({ ok: true, json: async () => posts })
  await Promise.all([first, second])
  assert.equal(search.archive.hidden, true)
  assert.equal(search.output.hidden, false)
  assert.equal(search.status.textContent, '1 result found.')
  assert.equal(search.results.children[0].children[1].children[0].children[0].textContent, 'Static sites')
  assert.equal(new URL(location.href).searchParams.get('q'), 'blog')

  location.href = 'https://example.test/blog/?q=cafe'
  listeners.popstate()
  await new Promise(setImmediate)
  assert.equal(search.input.value, 'cafe')
  assert.equal(search.results.children[0].children[1].children[0].children[0].textContent, 'Café notes')
  search.input.value = 'missing'
  await search.input.listeners.input()
  assert.match(search.status.textContent, /No results found/)
  assert.equal(search.results.children.length, 0)
  search.input.value = ''
  await search.input.listeners.input()
  assert.equal(search.archive.hidden, false)
  assert.equal(search.output.hidden, true)

  let prevented = false
  search.form.listeners.submit({ preventDefault: () => { prevented = true } })
  assert.equal(prevented, true)

  const failed = makeSearch()
  location.href = 'https://example.test/blog/?scope=notes&q=ai'
  globalThis.fetch = async () => ({ ok: false })
  initBlogSearch(failed.root)
  await new Promise(setImmediate)
  assert.equal(failed.input.value, 'ai')
  assert.match(failed.status.textContent, /could not load/)
  assert.equal(failed.archive.hidden, false)
  assert.equal(new URL(location.href).searchParams.has('scope'), false)
  globalThis.fetch = async () => ({ ok: true, json: async () => posts })
  await failed.input.listeners.input()
  assert.equal(failed.status.textContent, '1 result found.')
  assert.equal(failed.archive.hidden, true)
})
