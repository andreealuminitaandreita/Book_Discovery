import { useEffect, useState } from 'react'

export function useFetch(fetchData) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({
    fetchData: null,
    reloadCount: 0,
    data: null,
    error: null,
  })

  useEffect(() => {
    // nothing to load yet (for example, an empty search)
    if (!fetchData) return

    let ignore = false

    fetchData()
      .then((data) => {
        if (!ignore) setResult({ fetchData, reloadCount, data, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ fetchData, reloadCount, data: null, error })
      })

    // ignore the answer of an old request when a new one starts
    return () => {
      ignore = true
    }
  }, [fetchData, reloadCount])

  // the saved result belongs to the current request only if both values match
  const isCurrent = result.fetchData === fetchData && result.reloadCount === reloadCount
  const loading = Boolean(fetchData) && !isCurrent

  const retry = () => setReloadCount((count) => count + 1)

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    loading,
    retry,
  }
}