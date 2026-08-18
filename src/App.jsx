import { Routes, Route } from 'react-router-dom'
import "./styles/Global-styles.css.css"
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Checkout from './pages/Checkout.jsx'
import Auth from './pages/Auth.jsx'


const App = () => {

  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </div>
  )
}

export default App