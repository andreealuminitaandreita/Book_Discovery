import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import ReadingListProvider from './context/ReadingListProvider'
import SearchPage from './pages/SearchPage'
import BookPage from './pages/BookPage'
import ReadingListPage from './pages/ReadingListPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <ReadingListProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<SearchPage />} />
            <Route path="books/:id" element={<BookPage />} />
            <Route path="reading-list" element={<ReadingListPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ReadingListProvider>
    </BrowserRouter>
  )
}

export default App