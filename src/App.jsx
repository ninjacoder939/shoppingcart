import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import Products from './components/Products';
import Cart from './components/Cart';
import History from './components/History';
import Purchased from './components/Purchased';
import PaymentCallback from './components/PaymentCallback';
import BottomNav from './components/BottomNav';
import Checkout from './components/Checkout';

function App() {
  return (
    <div className="app">
      <Header />
      <main className='main-content' style={{paddingBottom: '80px'}}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/history" element={<History />} />
          <Route path="/purchased" element={<Purchased />} />
          <Route path="/payment-callback" element={<PaymentCallback />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

export default App;