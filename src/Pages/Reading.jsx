import { useContext } from 'react'
import { ReadContext } from '../Context/ReadContext'

function Reading() {
  const { readingBooks, removeFromReadings } = useContext(ReadContext)
  return (
    <section className="book-section">
      <h2>My Readings ({readingBooks.length})</h2>
      {readingBooks.length === 0 ? (
        <p>You have not added any books yet. Visit the Books page to choose one.</p>
      ) : (
        <div className="book-grid">
          {readingBooks.map(book => (
            <article className="book-card" key={book.key}>
              {book.cover_i ? (
                <img
                  className="book-cover"
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={`Cover of ${book.title}`}
                />
              ) : (
                <div className="book-cover book-cover-placeholder">No cover available</div>
              )}
              <div className="book-details">
                <h3>{book.title}</h3>
                <p>{book.author_name?.[0] || 'Author not listed'}</p>
                <small>{book.first_publish_year || 'Publication year not listed'}</small>
              </div>
              <div className="add">
                <button
                  type="button"
                  aria-label={`Remove ${book.title} from My Readings`}
                  onClick={() => removeFromReadings(book.key)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Reading
