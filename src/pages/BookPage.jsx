import { useParams } from 'react-router'
import { Typography } from '@mui/material'

function BookPage() {
  const { id } = useParams()

  return (
    <>
      <Typography variant="h1" gutterBottom>
        Cartea {id}
      </Typography>
      <Typography>Aici vor apărea detaliile cărții și edițiile ei.</Typography>
    </>
  )
}

export default BookPage