export function searchPosts(posts, query) {
  const normalize = (value) => String(value).normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return posts.filter((post) => {
    const text = normalize([post.title, post.description, ...(post.tags || []), post.content].join(' '))
    return terms.every((term) => text.includes(term))
  })
}

export function initBlogSearch(root) {
  const form = root.querySelector('form')
  const input = form.querySelector('input')
  const status = root.querySelector('[data-search-status]')
  const results = root.querySelector('[data-search-results]')
  let index
  let request = 0

  function getIndex() {
    if (!index) {
      index = fetch('/blog/search-index.json').then((response) => {
        if (!response.ok) throw new Error('Search index unavailable')
        return response.json()
      }).catch((error) => {
        index = undefined
        throw error
      })
    }
    return index
  }

  function showResult(post) {
    const article = document.createElement('article')
    article.className = 'publication-entry'
    const meta = document.createElement('div')
    meta.className = 'publication-meta'
    if (post.date) {
      const time = document.createElement('time')
      time.dateTime = post.date
      time.textContent = post.displayDate
      meta.append(time)
    }
    const tags = document.createElement('span')
    tags.textContent = (post.tags || []).join(' / ')
    meta.append(tags)
    const copy = document.createElement('div')
    copy.className = 'publication-copy'
    const heading = document.createElement('h4')
    const link = document.createElement('a')
    link.href = post.url
    link.textContent = post.title
    heading.append(link)
    const description = document.createElement('p')
    description.textContent = post.description
    copy.append(heading, description)
    article.append(meta, copy)
    return article
  }

  function showGroup(label, matches) {
    const section = document.createElement('section')
    section.className = 'search-result-group'
    const heading = document.createElement('h3')
    heading.textContent = label
    const list = document.createElement('div')
    list.className = 'publication-list'
    list.append(...matches.map(showResult))
    section.append(heading, list)
    return section
  }

  async function update() {
    const query = input.value.trim()
    const current = ++request
    const url = new URL(window.location.href)
    if (query) url.searchParams.set('q', query)
    else url.searchParams.delete('q')
    window.history.replaceState(null, '', url)
    results.replaceChildren()
    if (!query) {
      status.textContent = 'Enter a search term.'
      return
    }
    status.textContent = 'Searching…'
    try {
      const posts = await getIndex()
      if (current !== request) return
      const matches = searchPosts(posts, query)
      status.textContent = matches.length
        ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} found.`
        : 'No results found. Try different search terms.'
      const groups = [
        ['Projects', matches.filter((item) => item.type === 'project')],
        ['Field Notes', matches.filter((item) => item.type === 'post')],
      ]
      results.replaceChildren(...groups.filter(([, items]) => items.length)
        .map(([label, items]) => showGroup(label, items)))
    } catch {
      if (current === request) status.textContent = 'Search could not load. Try again.'
    }
  }

  input.value = new URL(window.location.href).searchParams.get('q') || ''
  root.hidden = false
  input.addEventListener('input', update)
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    update()
  })
  update()
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('[data-blog-search]')
  if (root) initBlogSearch(root)
}
