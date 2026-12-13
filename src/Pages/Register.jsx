import { useState } from 'react'
import { register } from '../localAccount'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Register() {
  const [message, setMessage] = useState('')

  const { state } = useLocation()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = data.get('email').trim().toLowerCase()
    const password = data.get('password')
    setBusy(true)
    try {
      if (!await register(email, password, data.get('name').trim())) {
        setMessage('This email is already registered. Please log in.')
        return
      }
      navigate('/login', { replace: true, state: { book: state?.book, registeredEmail: email } })
    } catch {
      setMessage('Please use HTTPS or localhost and enable browser storage.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="auth-label">JOIN OUR READING COMMUNITY</span>
        <h1>Create an account</h1>
        <p className="auth-description">Save the books you want to read next.</p>

        <label htmlFor="register-name">Name</label>
        <input id="register-name" name="name" type="text" placeholder="Your name" required />

        <label htmlFor="register-email">Email address</label>
        <input id="register-email" name="email" type="email" placeholder="you@example.com" required />

        <label htmlFor="register-password">Password</label>
        <input id="register-password" name="password" type="password" autoComplete="new-password" placeholder="At least 6 characters" minLength="6" required />

        <button className="auth-submit" type="submit" disabled={busy}>
          {busy ? 'Creating account…' : 'Create account'}
        </button>
        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">Already have an account? <Link state={state} to="/login">Log in</Link></p>
      </form>
    </main>
  )
}

export default Register
