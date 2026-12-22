import { Route, Routes } from 'react-router-dom'
import Architecture from './pages/Architecture'
import AboutPage from './pages/AboutPage'
import Engineer from './pages/Engineer'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import PartnerShip from './pages/PartnerShip'
import ReniMail from './pages/ReniMail'
import ScrollToTop from './component/ScrollToTop'
import { ReniProvider } from 'reni-sdk-react'

const reniToken = import.meta.env.VITE_RENI_TOKEN || 'missing-renimail-token'

const App = () => {
  return (
    <>
      <ReniProvider token={reniToken}>

        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/engineering" element={<Engineer />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/renimail" element={<ReniMail />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/partnership" element={<PartnerShip />} />
        </Routes>

      </ReniProvider>
    </>
  )
}

export default App
