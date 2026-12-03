import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BookCover from '../components/BookCover'
import AddToReadingList from '../components/AddToReadingList'
import { useFetch } from '../hooks/useFetch'
import { getBook } from '../api/openLibrary'

function BookPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const fetchBook = useCallback(() => getBook(id), [id])
  const { data: book, loading, error, retry } = useFetch(fetchBook)

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress aria-label="Se încarcă cartea" />
      </Box>
    )
  }

  // Open Library answers 404 when there is no book with this id
  if (error?.status === 404) {
    return (
      <>
        <Typography variant="h1" gutterBottom>
          Această carte nu există
        </Typography>
        <Typography sx={{ mb: 2 }}>Nu am găsit nicio carte cu codul {id}.</Typography>
        <Button component={Link} to="/" variant="contained">
          Înapoi la căutare
        </Button>
      </>
    )
  }

  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={retry}>
            Încearcă din nou
          </Button>
        }
      >
        Nu am putut încărca cartea. Verifică conexiunea la internet.
      </Alert>
    )
  }

  if (!book) return null

  const title = book.title || 'Fără titlu'
  const authors = book.authors.length > 0 ? book.authors.join(', ') : 'Autor necunoscut'
  // the short copy that is saved in the reading list
  const savedBook = {
    id: book.id,
    title: book.title,
    authors: book.authors,
    coverId: book.coverId,
  }

  return (
    <>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Înapoi
      </Button>

      <Grid container spacing={5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <BookCover coverId={book.coverId} title={title} author={authors} width={280} />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="overline" component="p" color="text.secondary">
            {book.firstPublished ? `Publicată prima dată: ${book.firstPublished}` : 'An necunoscut'}
          </Typography>
          <Typography variant="h1" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h6" component="p" color="primary" sx={{ mb: 3 }}>
            {authors}
          </Typography>

          <Box sx={{ mb: 4 }}>
            <AddToReadingList book={savedBook} />
          </Box>

          <Typography variant="h2" gutterBottom>
            Descriere
          </Typography>
          <Typography sx={{ whiteSpace: 'pre-line', lineHeight: 1.8, mb: 4 }}>
            {book.description || 'Nu există descriere pentru această carte.'}
          </Typography>

          {book.subjects.length > 0 && (
            <>
              <Typography variant="h2" gutterBottom>
                Subiecte
              </Typography>
              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mb: 4 }}>
                {book.subjects.slice(0, 10).map((subject) => (
                  <Chip key={subject} label={subject} variant="outlined" />
                ))}
              </Stack>
            </>
          )}

          <Typography variant="h2" gutterBottom>
            Ediții
          </Typography>
          {book.editions.length === 0 ? (
            <Typography color="text.secondary">Nu există informații despre ediții.</Typography>
          ) : (
            <List disablePadding>
              {book.editions.map((edition) => (
                <ListItem key={edition.id} divider disableGutters>
                  <ListItemText
                    primary={edition.title || title}
                    secondary={
                      [edition.publisher, edition.date, edition.language]
                        .filter(Boolean)
                        .join(' · ') || 'Fără detalii'
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Grid>
      </Grid>
    </>
  )
}

export default BookPage