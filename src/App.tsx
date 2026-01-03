import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Races from './pages/Races';
import Shop from './pages/Shop';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Club from './pages/Club';
import Services from './pages/Services';
import OrganizeRace from './pages/OrganizeRace';
import Checkout from './pages/Checkout'; // Future import
import ProductDetails from './pages/ProductDetails'; // Future import
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';

function App() {
  return (
    <CartProvider>
      <LocationProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="races" element={<Races />} />
              <Route path="shop" element={<Shop />} />
              <Route path="shop/:id" element={<ProductDetails />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="club" element={<Club />} />
              <Route path="services" element={<Services />} />
              <Route path="organize" element={<OrganizeRace />} />
            </Route>
          </Routes>
        </Router>
      </LocationProvider>
    </CartProvider>
  );
}

export default App;
