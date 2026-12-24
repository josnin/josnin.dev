export const POSTS_PER_PAGE = 3

export function tagSlug(tag) {
  const slug = tag.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  if (!slug) throw new Error(`Blog tag "${tag}" cannot be converted to a URL`)
  return slug
}

export function blogTags(posts) {
  const groups = new Map()
  const slugs = new Map()

  for (const post of posts) {
    const rawTags = post.data.tags || []
    const seen = new Set()
    for (const rawTag of Array.isArray(rawTags) ? rawTags : [rawTags]) {
      if (typeof rawTag !== 'string' || !rawTag.trim()) continue
      const name = rawTag.trim()
      const key = name.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      const slug = tagSlug(name)
      if (slugs.has(slug) && slugs.get(slug) !== key) {
        throw new Error(`Blog tags "${groups.get(slugs.get(slug)).name}" and "${name}" share the URL slug "${slug}"`)
      }
      if (!groups.has(key)) groups.set(key, { name, slug, posts: [] })
      slugs.set(slug, key)
      groups.get(key).posts.push(post)
    }
  }

  return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'))
}

export function blogTagPages(posts, pageSize = POSTS_PER_PAGE) {
  return blogTags(posts).flatMap(({ name, slug, posts: taggedPosts }) => {
    const root = `/blog/tags/${slug}/`
    const count = Math.ceil(taggedPosts.length / pageSize)
    const hrefs = Array.from({ length: count }, (_, index) =>
      index === 0 ? root : `${root}page/${index + 1}/`,
    )
    return hrefs.map((url, index) => ({
      name, slug, url, hrefs,
      pageNumber: index,
      previous: hrefs[index - 1],
      next: hrefs[index + 1],
      total: taggedPosts.length,
      posts: taggedPosts.slice(index * pageSize, (index + 1) * pageSize),
    }))
  })
}
