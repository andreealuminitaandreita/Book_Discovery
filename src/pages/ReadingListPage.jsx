import { useState } from 'react'
import { Link } from 'react-router'
import {
  Button,
  Paper,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import ReadingListItem from '../components/ReadingListItem'
import { READING_STATUSES } from '../context/ReadingListContext'
import { useReadingList } from '../hooks/useReadingList'

function ReadingListPage() {
  const { books } = useReadingList()
  
  const [filter, setFilter] = useState('all')

  
  const visibleBooks = filter === 'all' ? books : books.filter((book) => book.status === filter)
  const countFor = (status) => books.filter((book) => book.status === status).length

  return (
    <>
      <Typography variant="overline" component="p" color="primary">
        Biblioteca ta
      </Typography>
      <Typography variant="h1" gutterBottom>
        Lista mea de lectură
      </Typography>

      {books.length === 0 ? (
        <Paper sx={{ p: 4, mt: 4, textAlign: 'center' }}>
          <Typography variant="h2" gutterBottom>
            Lista ta e goală
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Caută o carte, deschide-o și apasă „Adaugă în listă”.
          </Typography>
          <Button component={Link} to="/" variant="contained">
            Caută cărți
          </Button>
        </Paper>
      ) : (
        <>
          <ToggleButtonGroup
            value={filter}
            exclusive
            
            onChange={(e, value) => value && setFilter(value)}
            aria-label="Filtrează după status"
            size="small"
            sx={{ my: 3, flexWrap: 'wrap' }}
          >
            <ToggleButton value="all">Toate ({books.length})</ToggleButton>
            {READING_STATUSES.map((status) => (
              <ToggleButton key={status.value} value={status.value}>
                {status.label} ({countFor(status.value)})
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          {visibleBooks.length === 0 ? (
            <Typography color="text.secondary">Nicio carte cu acest status.</Typography>
          ) : (
            <Stack spacing={3}>
              {visibleBooks.map((book) => (
                <ReadingListItem key={book.id} book={book} />
              ))}
            </Stack>
          )}
        </>
      )}
    </>
  )
}

export default ReadingListPage