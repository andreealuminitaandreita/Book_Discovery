import { createContext } from 'react'


export const ReadingListContext = createContext()


export const READING_STATUSES = [
  { value: 'want', label: 'Vreau să citesc' },
  { value: 'reading', label: 'Citesc' },
  { value: 'finished', label: 'Terminată' },
]