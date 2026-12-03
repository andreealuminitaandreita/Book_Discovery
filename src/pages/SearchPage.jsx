import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Pagination,
  Paper,
  Typography,
} from '@mui/material'
import SearchForm from '../components/SearchForm'
import BookCard from '../components/BookCard'
import { useFetch } from '../hooks/useFetch'
import { SEARCH_TYPES, searchBooks } from '../api/openLibrary'

const typeValues = SEARCH_TYPES.map((option) => option.value)

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const page = Number(searchParams.get('page')) || 1
  // if someone writes an unknown type in the URL, we search by title
  const type = typeValues.includes(searchParams.get('type')) ? searchParams.get('type') : 'title'

  // useCallback keeps the same function until type, query or page change,
  // so useFetch only makes a new request when the search really changes
  const fetchBooks = useCallback(() => searchBooks(type, query, page), [type, query, page])
  const { data, loading, error, retry } = useFetch(query ? fetchBooks : null)

  const handleSearch = (newType, text) => {
    setSearchParams({ type: newType, q: text })
  }

  const handlePageChange = (e, value) => {
    setSearchParams({ type, q: query, page: String(value) })
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: '#fbf7f4',
          borderRadius: 2,
          px: { xs: 3, md: 6 },
          py: { xs: 4, md: 6 },
          mb: 5,
        }}
      >
        <Typography variant="overline" component="p" sx={{ color: 'secondary.main' }}>
          Descoperă
        </Typography>
        <Typography variant="h1" gutterBottom>
          Găsește-ți următoarea carte
        </Typography>
        <Typography sx={{ mb: 4, maxWidth: 560, opacity: 0.85 }}>
          Caută printre milioanele de cărți din Open Library după titlu, autor sau subiect.
        </Typography>
        <Paper sx={{ p: 2, pb: 0, borderRadius: 1.5 }}>
          <SearchForm
            key={`${type}-${query}`}
            initialType={type}
            initialQuery={query}
            onSearch={handleSearch}
          />
        </Paper>
      </Box>

      {!query && (
        <Typography color="text.secondary">
          Alege după ce cauți și scrie un titlu, un autor sau un subiect.
        </Typography>
      )}

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress aria-label="Se încarcă cărțile" />
        </Box>
      )}

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retry}>
              Încearcă din nou
            </Button>
          }
        >
          Nu am putut încărca cărțile. Verifică conexiunea la internet.
        </Alert>
      )}

      {data && data.books.length === 0 && (
        <Alert severity="info">Nu am găsit cărți pentru „{query}”.</Alert>
      )}

      {data && data.books.length > 0 && (
        <>
          <Typography variant="h2" gutterBottom>
            Rezultate pentru „{query}”
          </Typography>
          <Grid container spacing={3}>
            {data.books.map((book) => (
              <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <BookCard book={book} />
              </Grid>
            ))}
          </Grid>
          {data.totalPages > 1 && (
            <Pagination
              count={data.totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
            />
          )}
        </>
      )}
    </>
  )
}

export default SearchPage