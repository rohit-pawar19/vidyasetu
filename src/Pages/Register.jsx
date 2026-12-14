import { useState } from 'react'
import { register } from '../localAccount'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Register() {
  const [message, setMessage] = useState('')

  const { state } = useLocation()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = data.get('email').trim().toLowerCase()
    const password = data.get('password')
    const name = data.get('name').trim()
    if (!name || !password.trim()) {
      setMessage('Please enter your full name and password.')
      return
    }
    try {
      if (!register(email, password, name)) {
        setMessage('This email is already registered. Please log in.')
        return
      }
      navigate('/login', { replace: true, state: { book: state?.book, registeredEmail: email } })
    } catch {
      setMessage('Unable to register. Check your browser storage settings.')
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="auth-label">JOIN OUR READING COMMUNITY</span>
        <h1>Create an account</h1>
        <p className="auth-description">Save the books you want to read next.</p>

        <label htmlFor="register-name">Full name</label>
        <input id="register-name" name="name" type="text" placeholder="Your name" required />

        <label htmlFor="register-email">Email address</label>
        <input id="register-email" name="email" type="email" placeholder="you@example.com" required />

        <label htmlFor="register-password">Password</label>
        <input id="register-password" name="password" type="password" autoComplete="new-password" placeholder="At least 6 characters" minLength="6" required />

        <button className="auth-submit" type="submit">Create account</button>
        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">Already have an account? <Link state={state} to="/login">Log in</Link></p>
      </form>
    </main>
  )
}

export default Register
