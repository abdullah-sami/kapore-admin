import { useState, useEffect, useCallback } from 'react'

/**
 * Generic fetch hook.
 * @param {Function} fetchFn - async function that returns an axios response
 * @param {Array}    deps    - dependency array to re-trigger fetch
 */
export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const run = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data: result } = await fetchFn()
      setData(result)
    } catch (err) {
      setError(err?.response?.data?.detail || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    run()
  }, [run])

  return { data, loading, error, refetch: run }
}