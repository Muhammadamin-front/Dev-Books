import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import FreeBooks from './pages/FreeBooks';
import Reader from './pages/Reader';
import Cart from './pages/Cart';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reader/:id" element={<Reader />} />
        <Route
          path="*"
          element={
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <main style={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/book/:id" element={<BookDetail />} />
                  <Route path="/free" element={<FreeBooks />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div className="page">
      <div className="container">
        <div className="empty-state">
          <div className="icon">🔍</div>
          <h3>404 — Sahifa topilmadi</h3>
          <a href="/" style={{ color: 'var(--yellow)', marginTop: 12, display: 'inline-block', fontWeight: 600 }}>
            ← Bosh sahifaga qaytish
          </a>
        </div>
      </div>
    </div>
  );
}
