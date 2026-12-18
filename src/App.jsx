import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import AllRecipes from './pages/AllRecipes'
import Wishlist from './pages/Wishlist'
import View from './pages/View'
import Footer from './componends/Footer'
import Pnf from './pages/Pnf'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<AllRecipes />} />
        <Route path='/View/:id' element={<View />} />
        <Route path='/Wishlist' element={<Wishlist />} />
        <Route path='/*' element={<Pnf />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
