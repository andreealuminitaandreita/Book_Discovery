import { ReadingListContext } from './ReadingListContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

// every change to the reading list goes through this function
// and returns a new array, the old state is never changed
function readingListReducer(books, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      // a book can be only once in the list
      if (books.some((book) => book.id === action.book.id)) return books
      return [...books, { ...action.book, status: 'want', rating: null, note: '' }]

    case 'REMOVE_BOOK':
      return books.filter((book) => book.id !== action.id)

    case 'SET_STATUS':
      return books.map((book) => (book.id === action.id ? { ...book, status: action.status } : book))

    case 'SET_RATING':
      return books.map((book) => (book.id === action.id ? { ...book, rating: action.rating } : book))

    case 'SET_NOTE':
      return books.map((book) => (book.id === action.id ? { ...book, note: action.note } : book))

    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

function ReadingListProvider({ children }) {
  const [books, setBooks] = useLocalStorage('book-reading-list', [])

  // works like the dispatch from useReducer, but the result is saved in localStorage
  const dispatch = (action) => {
    setBooks((current) => readingListReducer(current, action))
  }

  return <ReadingListContext value={{ books, dispatch }}>{children}</ReadingListContext>
}

export default ReadingListProvider