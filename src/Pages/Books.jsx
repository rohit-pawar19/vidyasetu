import { useContext, useEffect, useState } from 'react'
import { ReadContext } from '../Context/ReadContext'

function Books() {
   const { readingBooks, addToReadings } = useContext(ReadContext)
   const [books, setBooks] = useState([])
  
    // Get books once when the home page opens.
    useEffect(() => {
      fetch('https://openlibrary.org/search.json?q=javascript&limit=30')
        .then(response => response.json())
        .then(data => setBooks(data.docs || []))
        .catch(error => console.log(error))
    }, [])
  return (
    <div>
       <section className="book-section">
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
    </div>
  )
}

export default Books
