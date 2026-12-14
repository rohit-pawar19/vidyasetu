const accountKey = email => 'vidyasetu:account:' + email
const sessionKey = 'vidyasetu:session'

function getAccount(email) {
  return JSON.parse(localStorage.getItem(accountKey(email)))
}

// Demo only. Use dummy passwords because browser storage is readable.
export function register(email, password, name) {
  const account = getAccount(email)
  // Older accounts can register again without changing their book storage.
  if (account && !account.hash) return false
  if (localStorage.getItem(sessionKey) === email) logout()
  localStorage.setItem(accountKey(email), JSON.stringify({ name, email, password }))
  return true
}

export function login(email, password) {
  const account = getAccount(email)
  if (account?.hash) {
    return 'Please register again with the same email to keep your reading list.'
  }
  if (!account || account.password !== password) return 'Invalid email or password'

  localStorage.setItem(sessionKey, email)
  return null
}

export function logout() {
  localStorage.removeItem(sessionKey)
}

export function currentUser() {
  const email = localStorage.getItem(sessionKey)
  return email && getAccount(email)?.email === email ? email : null
}

export function readings(email) {
  return email ? JSON.parse(localStorage.getItem('vidyasetu:books:' + email) || '[]') : []
}

export function removeBook(email, bookKey) {
  if (!email || currentUser() !== email) return
  const remaining = readings(email).filter(book => book.key !== bookKey)
  localStorage.setItem('vidyasetu:books:' + email, JSON.stringify(remaining))
}

export function saveBook(email, book) {
  if (!email || currentUser() !== email) return false
  const books = readings(email)
  if (!books.some(item => item.key === book.key)) {
    const { key, title, cover_i, author_name, first_publish_year } = book
    books.push({ key, title, cover_i, author_name, first_publish_year })
    localStorage.setItem('vidyasetu:books:' + email, JSON.stringify(books))
  }
  return true
}
