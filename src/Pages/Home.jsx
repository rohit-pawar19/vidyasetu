import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ReadContext } from '../Context/ReadContext'

function Home() {
  const { readingBooks, addToReadings } = useContext(ReadContext)
  // Store the books that come back from Open Library.
  const [books, setBooks] = useState([])

  // Get books once when the home page opens.
  useEffect(() => {
    fetch('https://openlibrary.org/search.json?q=javascript&limit=10')
      .then(response => response.json())
      .then(data => setBooks(data.docs || []))
      .catch(error => console.log(error))
  }, [])

  return (
    <main className="HomeContainer">
      <div className="banner">
      </div>

      <section className="book-section">
        <h2>JavaScript Books</h2>
        <div className="book-grid">
          {books.map(book => (
            <article className="book-card" key={book.key}>
              {book.cover_i ? (
                <img
                  className="book-cover"
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                />
              ) : (
                <div className="book-cover book-cover-placeholder">
                  No cover available
                </div>
              )}

              <div className="book-details">
                <h3>{book.title}</h3>
                <p>{book.author_name?.[0] || 'Author not listed'}</p>
                <small>{book.first_publish_year || 'Publication year not listed'}</small>
              </div>

              <div className="add">
                <button
                  onClick={() => addToReadings(book)}
                  disabled={readingBooks.some(readingBook => readingBook.key === book.key)}
                >
                  {readingBooks.some(readingBook => readingBook.key === book.key)
                    ? 'Added to My Readings'
                    : 'Add to My Readings'}
                </button>
              </div>

            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <span className="about-label">ABOUT VIDYASETU</span>
        <h2>A little bridge to your next great read.</h2>
        <p>
          VidyaSetu helps curious readers discover books, explore new ideas, and keep track
          of the programming languages they want to read. We believe every good book can open a new door.
        </p>
        <Link to="/books" className="about-link">Explore the book collection <span>→</span></Link>
      </section>
    </main>
  )
}

export default Home
