import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-brand">
        <strong>VidyaSetu</strong>
        <span>Read · Learn · Grow</span>
      </div>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/reading">My Readings</Link>
        <Link to="/login">Login</Link>
      </div>
      <p>© {new Date().getFullYear()} VidyaSetu. All rights reserved.</p>
    </footer>
  )
}

export default Footer
