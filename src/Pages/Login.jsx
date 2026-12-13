import { useContext, useState } from 'react'
import { hasAccount } from '../localAccount'
import { ReadContext } from '../Context/ReadContext'
import { Link, useLocation } from 'react-router-dom'

function Login() {
  const [message, setMessage] = useState('')

  const { state } = useLocation()
  const { signIn } = useContext(ReadContext)

  async function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = data.get('email').trim().toLowerCase()
    try {
      if (!hasAccount(email)) {
        setMessage('No account found for this email in this browser on this site.')
      } else if (!await signIn(email, data.get('password'), state?.book)) {
        setMessage('Incorrect password. Check capitalization and any extra spaces.')
      }
    } catch {
      setMessage('Please use HTTPS or localhost and enable browser storage.')
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="auth-label">WELCOME BACK</span>
        <h1>Log in to VidyaSetu</h1>
        {state?.registeredEmail && <p role="status">Account created. Enter your password to log in.</p>}
        <p className="auth-description">{state?.book ? 'Log in to add ' + state.book.title + ' to My Readings.' : 'Pick up where your next great read begins.'}</p>

        <label htmlFor="login-email">Email address</label>
        <input id="login-email" name="email" type="email" defaultValue={state?.registeredEmail ?? ''} autoComplete="username" placeholder="you@example.com" required />

        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />

        <button className="auth-submit" type="submit">Log in</button>
        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">New to VidyaSetu? <Link state={{ book: state?.book }} to="/register">Create an account</Link></p>
      </form>
    </main>
  )
}

export default Login
