import { Link, Outlet, useLocation } from 'react-router'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined'

const links = [
  { to: '/', label: 'Căutare' },
  { to: '/reading-list', label: 'Lista mea' },
]

function Layout() {
  const location = useLocation()

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1.5 }}>
          <AutoStoriesOutlinedIcon sx={{ color: 'secondary.main', fontSize: 30 }} />
          <Typography variant="h6" component="p" sx={{ flexGrow: 1 }}>
            Book Discovery
          </Typography>
          <Box component="nav" aria-label="Navigare principală" sx={{ display: 'flex', gap: 1 }}>
            {links.map((link) => {
              const isActive = location.pathname === link.to

              return (
                <Button
                  key={link.to}
                  component={Link}
                  to={link.to}
                  variant={isActive ? 'contained' : 'text'}
                  color={isActive ? 'secondary' : 'inherit'}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </Button>
              )
            })}
          </Box>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ py: 5 }}>
        <Outlet />
      </Container>
    </>
  )
}

export default Layout