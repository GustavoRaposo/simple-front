import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import ButtonExamples from './pages/ButtonExamples/ButtonExamples'
import BadgeExamples from './pages/BadgeExamples/BadgeExamples'
import CardExamples from './pages/CardExamples/CardExamples'
import CarouselExamples from './pages/CarouselExamples/CarouselExamples'
import HeaderExamples from './pages/HeaderExamples/HeaderExamples'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/components/button" element={<ButtonExamples />} />
        <Route path="/components/badge" element={<BadgeExamples />} />
        <Route path="/components/card" element={<CardExamples />} />
        <Route path="/components/carousel" element={<CarouselExamples />} />
        <Route path="/components/header" element={<HeaderExamples />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
