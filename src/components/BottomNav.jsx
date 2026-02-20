// src/components/BottomNav.jsx
import { NavLink } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import './BottomNav.css';

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
      >
        <HomeIcon />
        <span>Home</span>
      </NavLink>

      <NavLink 
        to="/cart" 
        className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
      >
        <ShoppingCartIcon />
        <span>Cart</span>
      </NavLink>

      <NavLink 
        to="/history" 
        className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
      >
        <ReceiptLongIcon />
        <span>Orders</span>
      </NavLink>

      <NavLink 
        to="/purchased" 
        className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
      >
        <LocalMallIcon />
        <span>Purchases</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;