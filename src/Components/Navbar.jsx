import React, { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ReadContext } from '../Context/ReadContext'
import { ThemeContext } from '../Context/ThemeContext'
import './Navbar.css'

function Navbar() {
  const { readingBooks, user, signOut } = useContext(ReadContext)
  const { state, dispatch } = useContext(ThemeContext)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  return (
    <nav>
      <div className="logo">
        <img src="/logo1.png" alt="VidyaSetu" />
      </div>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/reading">Reading <span className="reading-count">{readingBooks.length}</span></Link>
        {user ? <button className="theme-toggle" onClick={signOut}>Logout</button> : <Link to="/login">Login</Link>}
        <button className="theme-toggle" onClick={() => dispatch({ type: 'Toggle_theme' })}>
          {state.theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
