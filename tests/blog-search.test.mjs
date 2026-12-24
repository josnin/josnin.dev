import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initBlogSearch, searchPosts } from '../src/js/blog-search.js'

const posts = [
  { type: 'post', title: 'Café notes', description: 'Developer tools', tags: ['AI'], content: 'Review every command', url: '/blog/cafe/', date: '2026-01-01', displayDate: '01 Jan 2026' },
  { type: 'post', title: 'Static sites', description: 'A guide', tags: ['Web'], content: 'Build your blog', url: '/blog/static/', date: '2025-01-01', displayDate: '01 Jan 2025' },
  { type: 'project', title: 'AI tools', description: 'An assistant', tags: ['ai'], url: '/#project-ai-tools' },
]

test('searches all fields case-insensitively and requires every term', () => {
  assert.deepEqual(searchPosts(posts, ' CAFe command '), [posts[0]])
  assert.deepEqual(searchPosts(posts, 'ai developer'), [posts[0]])
  assert.deepEqual(searchPosts(posts, 'assistant'), [posts[2]])
  assert.deepEqual(searchPosts(posts, 'blog'), [posts[1]])
  assert.deepEqual(searchPosts(posts, 'cafe blog'), [])
  assert.deepEqual(searchPosts(posts, '  '), [])
})

class Element {
  constructor() {
    this.children = []
    this.listeners = {}
    this.hidden = true
    this.value = ''
  }
  append(...children) { this.children.push(...children) }
  replaceChildren(...children) { this.children = children }
  addEventListener(type, listener) { this.listeners[type] = listener }
}

test('updates results, discards stale searches, and retries failed requests', async (t) => {
  const previous = { document: globalThis.document, window: globalThis.window, fetch: globalThis.fetch }
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key]
      else globalThis[key] = value
    }
  })

  const input = new Element()
  const form = new Element()
  form.querySelector = () => input
  const status = new Element()
  const results = new Element()
  const root = new Element()
  root.querySelector = (selector) => ({
    form, '[data-search-status]': status, '[data-search-results]': results,
  })[selector]
  globalThis.document = { createElement: () => new Element() }
  const location = { href: 'https://example.test/blog/search/' }
  globalThis.window = { location, history: { replaceState: (_, __, url) => { location.href = url.href } } }
  let resolveFetch
  let calls = 0
  globalThis.fetch = () => {
    calls++
    return new Promise((resolve) => { resolveFetch = resolve })
  }

  initBlogSearch(root)
  assert.equal(root.hidden, false)
  assert.equal(status.textContent, 'Enter a search term.')
  input.value = 'cafe'
  const first = input.listeners.input()
  input.value = 'blog'
  const second = input.listeners.input()
  assert.equal(calls, 1)
  resolveFetch({ ok: true, json: async () => posts })
  await Promise.all([first, second])
  assert.equal(status.textContent, '1 result found.')
  assert.equal(results.children[0].children[0].textContent, 'Field Notes')
  assert.equal(results.children[0].children[1].children[0].children[1].children[0].children[0].textContent, 'Static sites')
  assert.equal(new URL(location.href).searchParams.get('q'), 'blog')

  input.value = 'ai'
  await input.listeners.input()
  assert.equal(status.textContent, '2 results found.')
  assert.deepEqual(results.children.map((group) => group.children[0].textContent), ['Projects', 'Field Notes'])
  assert.equal(results.children[0].children[1].children[0].children[1].children[0].children[0].href, '/#project-ai-tools')

  let prevented = false
  form.listeners.submit({ preventDefault: () => { prevented = true } })
  assert.equal(prevented, true)

  input.value = 'missing'
  await input.listeners.input()
  assert.match(status.textContent, /No results found/)
  assert.equal(results.children.length, 0)

  input.value = ''
  await input.listeners.input()
  assert.equal(status.textContent, 'Enter a search term.')
  assert.equal(results.children.length, 0)

  const failedRoot = new Element()
  const failedInput = new Element()
  const failedForm = new Element()
  failedForm.querySelector = () => failedInput
  const failedStatus = new Element()
  const failedResults = new Element()
  failedRoot.querySelector = (selector) => ({
    form: failedForm, '[data-search-status]': failedStatus, '[data-search-results]': failedResults,
  })[selector]
  location.href = 'https://example.test/blog/search/?q=ai'
  globalThis.fetch = async () => ({ ok: false })
  initBlogSearch(failedRoot)
  await new Promise(setImmediate)
  assert.equal(failedInput.value, 'ai')
  assert.match(failedStatus.textContent, /could not load/)
  globalThis.fetch = async () => ({ ok: true, json: async () => posts })
  await failedInput.listeners.input()
  assert.equal(failedStatus.textContent, '2 results found.')
})
