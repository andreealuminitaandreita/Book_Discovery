import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import { getCoverUrl } from '../api/openLibrary'

// the cover looks like a real book: rounded right edge,
// a darker strip on the left for the spine and a soft shadow
function BookCover({ coverId, title, author, width = 180 }) {
  const [failed, setFailed] = useState(false)
  const src = getCoverUrl(coverId)
  const showImage = src && !failed

  return (
    <Box
      className="book-cover"
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: width,
        mx: 'auto',
        aspectRatio: '2 / 3',
        borderRadius: '4px 12px 12px 4px',
        overflow: 'hidden',
        boxShadow: '6px 8px 18px rgba(90, 16, 41, 0.25)',
        transition: 'transform 0.25s ease',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: '0 auto 0 0',
          width: 10,
          background:
            'linear-gradient(to right, rgba(0, 0, 0, 0.3), rgba(255, 255, 255, 0.15), transparent)',
          zIndex: 1,
        },
      }}
    >
      {showImage ? (
        <Box
          component="img"
          src={src}
          alt={`Coperta cărții ${title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        // no cover: we draw a simple one with the title and the author
        <Box
          role="img"
          aria-label={`Nu există copertă pentru ${title}`}
          sx={{
            height: '100%',
            p: 2,
            pl: 3,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            bgcolor: 'primary.main',
            color: '#fbf7f4',
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              lineHeight: 1.2,
              display: '-webkit-box',
              WebkitLineClamp: 5,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {title}
          </Typography>
          <Typography variant="caption" sx={{ color: 'secondary.main' }}>
            {author}
          </Typography>
        </Box>
      )}
    </Box>
  )
}

export default BookCover