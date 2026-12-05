import { Link } from 'react-router'
import {
  Box,
  Button,
  Card,
  MenuItem,
  Rating,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import BookCover from './BookCover'
import { READING_STATUSES } from '../context/ReadingListContext'
import { useReadingList } from '../hooks/useReadingList'

const MAX_NOTE_LENGTH = 500

function ReadingListItem({ book }) {
  const { dispatch } = useReadingList()
  const title = book.title || 'Fără titlu'
  const authors = book.authors.length > 0 ? book.authors.join(', ') : 'Autor necunoscut'

  return (
    <Card sx={{ p: { xs: 2, sm: 3 } }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
        <Box
          component={Link}
          to={`/books/${book.id}`}
          sx={{
            display: 'block',
            width: 110,
            flexShrink: 0,
            mx: { xs: 'auto', sm: 0 },
            textDecoration: 'none',
          }}
        >
          <BookCover coverId={book.coverId} title={title} author={authors} width={110} />
        </Box>

        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h6"
            component={Link}
            to={`/books/${book.id}`}
            sx={{
              color: 'text.primary',
              textDecoration: 'none',
              '&:hover': { color: 'primary.main' },
            }}
          >
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {authors}
          </Typography>

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            sx={{ mb: 2, alignItems: { md: 'center' } }}
          >
            <TextField
              select
              id={`status-${book.id}`}
              label="Status"
              value={book.status}
              onChange={(e) =>
                dispatch({ type: 'SET_STATUS', id: book.id, status: e.target.value })
              }
              size="small"
              sx={{ minWidth: 190 }}
            >
              {READING_STATUSES.map((status) => (
                <MenuItem key={status.value} value={status.value}>
                  {status.label}
                </MenuItem>
              ))}
            </TextField>

            <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
              <Typography component="legend" variant="body2" color="text.secondary">
                Nota ta
              </Typography>
              <Rating
                name={`rating-${book.id}`}
                value={book.rating}
                // value is null when the user clicks the same star again to remove the rating
                onChange={(e, value) =>
                  dispatch({ type: 'SET_RATING', id: book.id, rating: value })
                }
                getLabelText={(value) => `${value} ${value === 1 ? 'stea' : 'stele'}`}
                emptyLabelText="Fără notă"
              />
            </Box>
          </Stack>

          <TextField
            label="Notiță personală"
            placeholder="Ce ți-a plăcut, ce vrei să ții minte…"
            value={book.note}
            onChange={(e) =>
              dispatch({
                type: 'SET_NOTE',
                id: book.id,
                note: e.target.value.slice(0, MAX_NOTE_LENGTH),
              })
            }
            helperText={`${book.note.length}/${MAX_NOTE_LENGTH} caractere`}
            slotProps={{ htmlInput: { maxLength: MAX_NOTE_LENGTH } }}
            multiline
            minRows={2}
            fullWidth
          />

          <Box sx={{ mt: 1, textAlign: 'right' }}>
            <Button
              color="error"
              startIcon={<DeleteOutlinedIcon />}
              aria-label={`Scoate „${title}” din listă`}
              onClick={() => dispatch({ type: 'REMOVE_BOOK', id: book.id })}
            >
              Scoate din listă
            </Button>
          </Box>
        </Box>
      </Stack>
    </Card>
  )
}

export default ReadingListItem