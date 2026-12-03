const BASE_URL = 'https://openlibrary.org'
const COVERS_URL = 'https://covers.openlibrary.org/b/id'
const SEARCH_FIELDS = 'key,title,author_name,first_publish_year,cover_i,edition_count'

export const PAGE_SIZE = 20

// the fields we can search by, with the label shown in the form
export const SEARCH_TYPES = [
  { value: 'title', label: 'Titlu' },
  { value: 'author', label: 'Autor' },
  { value: 'subject', label: 'Subiect' },
]

async function request(url) {
  const response = await fetch(url)

  if (!response.ok) {
    const error = new Error(`Cererea a eșuat (${response.status})`)
    error.status = response.status
    throw error
  }

  return response.json()
}

// '/works/OL27448W' -> 'OL27448W'
function getId(key) {
  return key.split('/').pop()
}

// the description can be a text or an object like { value: '...' }
function getText(value) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value.value ?? ''
}

function normaliseBook(doc) {
  return {
    id: getId(doc.key),
    title: doc.title ?? '',
    authors: doc.author_name ?? [],
    year: doc.first_publish_year ?? null,
    coverId: doc.cover_i ?? null,
    editionCount: doc.edition_count ?? 0,
  }
}

function normaliseEdition(entry) {
  return {
    id: getId(entry.key),
    title: entry.title ?? '',
    publisher: entry.publishers?.[0] ?? '',
    date: entry.publish_date ?? '',
    language: entry.languages?.[0] ? getId(entry.languages[0].key) : '',
  }
}

export function getCoverUrl(coverId) {
  if (!coverId) return null
  return `${COVERS_URL}/${coverId}-M.jpg`
}

// type is 'title', 'author' or 'subject'
export async function searchBooks(type, text, page) {
  const params = new URLSearchParams({
    [type]: text,
    page,
    limit: PAGE_SIZE,
    fields: SEARCH_FIELDS,
  })
  const data = await request(`${BASE_URL}/search.json?${params}`)

  return {
    books: data.docs.map(normaliseBook),
    totalPages: Math.ceil(data.numFound / PAGE_SIZE),
  }
}

export async function getBook(id) {
  const [work, editions] = await Promise.all([
    request(`${BASE_URL}/works/${id}.json`),
    request(`${BASE_URL}/works/${id}/editions.json?limit=10`),
  ])

  // the work only has the author ids, so we ask for each author's name
  const authorIds = (work.authors ?? [])
    .filter((item) => item.author?.key)
    .map((item) => getId(item.author.key))
  const authors = await Promise.all(
    authorIds.map((authorId) => request(`${BASE_URL}/authors/${authorId}.json`)),
  )

  return {
    id,
    title: work.title ?? '',
    authors: authors.map((author) => author.name ?? ''),
    firstPublished: work.first_publish_date ?? '',
    description: getText(work.description),
    subjects: work.subjects ?? [],
    coverId: work.covers?.[0] ?? null,
    editions: (editions.entries ?? []).map(normaliseEdition),
  }
}