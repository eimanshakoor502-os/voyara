import { useEffect, useState } from 'react'

export function useFetch(url, headers) {
  const [result, setResult] = useState({ url: null, data: null, error: null })
  const auth = headers?.Authorization

  useEffect(() => {
    let active = true
    fetch(url, auth ? { headers: { Authorization: auth } } : undefined)
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`)
        return res.json()
      })
      .then((data) => active && setResult({ url, data, error: null }))
      .catch((err) => active && setResult({ url, data: null, error: err.message }))
    return () => {
      active = false
    }
  }, [url, auth])

  const loading = result.url !== url
  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  }
}