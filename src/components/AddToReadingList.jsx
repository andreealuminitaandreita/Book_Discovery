import { useState } from 'react'
import { Link } from 'react-router'
import { Alert, Button, Snackbar } from '@mui/material'
import BookmarkAddOutlinedIcon from '@mui/icons-material/BookmarkAddOutlined'
import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded'
import { useReadingList } from '../hooks/useReadingList'

// book is the short copy that is saved: id, title, authors, coverId
function AddToReadingList({ book }) {
  const { books, dispatch } = useReadingList()
  const [showMessage, setShowMessage] = useState(false)
  const isSaved = books.some((item) => item.id === book.id)

  const handleAdd = () => {
    dispatch({ type: 'ADD_BOOK', book })
    setShowMessage(true)
  }

  return (
    <>
      {isSaved ? (
        <Button
          component={Link}
          to="/reading-list"
          variant="outlined"
          size="large"
          startIcon={<BookmarkAddedIcon />}
        >
          Este în lista ta
        </Button>
      ) : (
        <Button
          variant="contained"
          size="large"
          startIcon={<BookmarkAddOutlinedIcon />}
          onClick={handleAdd}
        >
          Adaugă în listă
        </Button>
      )}

      <Snackbar
        open={showMessage}
        autoHideDuration={3000}
        onClose={() => setShowMessage(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setShowMessage(false)}>
          Cartea a fost adăugată în listă, cu statusul „Vreau să citesc”.
        </Alert>
      </Snackbar>
    </>
  )
}

export default AddToReadingList