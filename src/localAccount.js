const accountKey = email => 'vidyasetu:account:' + email
const sessionKey = 'vidyasetu:session'

async function passwordHash(password, salt) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000,
  }, key, 256)
  return btoa(String.fromCharCode(...new Uint8Array(bits)))
}

export async function register(email, password, name) {
  const salt = crypto.randomUUID()
  const hash = await passwordHash(password, salt)
  if (localStorage.getItem(accountKey(email))) return false
  localStorage.setItem(accountKey(email), JSON.stringify({ name, salt, hash }))
  return true
}

export function hasAccount(email) {
  return localStorage.getItem(accountKey(email)) !== null
}

export async function login(email, password) {
  const account = JSON.parse(localStorage.getItem(accountKey(email)))
  if (!account || await passwordHash(password, account.salt) !== account.hash) return false
  localStorage.setItem(sessionKey, email)
  return true
}

export function logout() {
  localStorage.removeItem(sessionKey)
}

export function currentUser() {
  const email = localStorage.getItem(sessionKey)
  return email && localStorage.getItem(accountKey(email)) ? email : null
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
