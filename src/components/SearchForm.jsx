import { useState } from 'react'
import { Button, MenuItem, Stack, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { SEARCH_TYPES } from '../api/openLibrary'

function SearchForm({ initialType, initialQuery, onSearch }) {
  const [type, setType] = useState(initialType)
  const [query, setQuery] = useState(initialQuery)
  const [error, setError] = useState('')

  const handleQueryChange = (e) => {
    setQuery(e.target.value)
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = query.trim()

    if (text.length < 2) {
      setError('Scrie cel puțin 2 caractere.')
      return
    }

    onSearch(type, text)
  }

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit}
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ alignItems: { sm: 'flex-start' } }}
    >
      <TextField
        select
        label="Caută după"
        value={type}
        onChange={(e) => setType(e.target.value)}
        helperText=" "
        sx={{ minWidth: 150 }}
      >
        {SEARCH_TYPES.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Ce cauți?"
        placeholder="de exemplu: Tolkien"
        value={query}
        onChange={handleQueryChange}
        error={Boolean(error)}
        helperText={error || ' '}
        fullWidth
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        startIcon={<SearchIcon />}
        sx={{ height: 56, px: 4 }}
      >
        Caută
      </Button>
    </Stack>
  )
}

export default SearchForm