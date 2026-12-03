import { Link } from 'react-router'
import { Box, Card, CardActionArea, Typography } from '@mui/material'
import BookCover from './BookCover'

function BookCard({ book }) {
  const title = book.title || 'Fără titlu'
  const authors = book.authors.length > 0 ? book.authors.join(', ') : 'Autor necunoscut'
  const year = book.year ?? 'An necunoscut'
  const editions = book.editionCount === 1 ? '1 ediție' : `${book.editionCount} ediții`

  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea
        component={Link}
        to={`/books/${book.id}`}
        sx={{
          height: '100%',
          p: 2.5,
          '&:hover .book-cover': { transform: 'translateY(-6px) rotate(-1.5deg)' },
        }}
      >
        <BookCover coverId={book.coverId} title={title} author={authors} />
        <Box sx={{ mt: 2.5 }}>
          <Typography
            variant="subtitle1"
            component="h3"
            sx={{
              fontWeight: 700,
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {authors}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {year} · {editions}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  )
}

export default BookCard 