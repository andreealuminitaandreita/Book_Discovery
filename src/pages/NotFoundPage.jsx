import { Link } from 'react-router'
import { Button, Typography } from '@mui/material'

function NotFoundPage() {
  return (
    <>
      <Typography variant="h1" gutterBottom>
        Pagina nu există
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Adresa pe care ai deschis-o nu există în aplicație.
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Înapoi la căutare
      </Button>
    </>
  )
}

export default NotFoundPage