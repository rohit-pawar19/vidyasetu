import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Books from './Pages/Books'
import Reading from './Pages/Reading'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Footer from './Components/Footer'
import { ReadProvider } from './Context/ReadContext'
import { ThemeProvider } from './Context/ThemeContext'



function App() {
  return (
    <ReadProvider>
      <ThemeProvider>
        <div className="app-layout">
          <Navbar />
          <div className="app-content">
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/books" element={<Books />}/>
              <Route path="/reading" element={<Reading />}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/register" element={<Register/>}/>
            </Routes>
          </div>
          <Footer/>
        </div>
      </ThemeProvider>
    </ReadProvider>
  )
}

export default App
