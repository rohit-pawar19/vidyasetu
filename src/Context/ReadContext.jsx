import { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { currentUser, login, logout, readings, removeBook, saveBook } from '../localAccount'

export const ReadContext = createContext()

function loadSession() {
  const user = currentUser()
  return { user, readingBooks: readings(user) }
}

export function ReadProvider({ children }) {
  const [session, setSession] = useState(loadSession)
  const navigate = useNavigate()

  useEffect(() => {
    function refresh() {
      setSession(loadSession())
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  function signIn(email, password, book) {
    const error = login(email, password)
    if (error) return error
    if (book) saveBook(email, book)
    setSession(loadSession())
    navigate(book ? '/reading' : '/', { replace: true })
    return null
  }

  function signOut() {
    logout()
    setSession(loadSession())
  }

  function addToReadings(book) {
    if (!saveBook(session.user, book)) {
      window.alert('First login please')
      navigate('/login', { state: { book } })
    }
    setSession(loadSession())
  }

  function removeFromReadings(bookKey) {
    removeBook(session.user, bookKey)
    setSession(loadSession())
  }

  return (
    <ReadContext.Provider value={{ ...session, signIn, signOut, addToReadings, removeFromReadings }}>
      {children}
    </ReadContext.Provider>
  )
}
