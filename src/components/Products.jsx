import { useState, useEffect } from 'react';
import axios from 'axios';
const API = import.meta.env.VITE_API_URL;


const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    //axios.get('http://localhost:5000/products').then(res => setProducts(res.data));
    axios.get(`${API}/products`).then(res => setProducts(res.data));  
  }, []);

  const addToCart = async (id) => {
    if (!localStorage.getItem('token')) return alert('Login first');
    try {
      //await axios.post('http://localhost:5000/add-to-cart', { product_id: id, quantity: 1 }, {
      await axios.post(`${API}/add-to-cart`, { product_id: id, quantity: 1 }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      alert('Added to cart');
    } catch (err) {
      alert('Error');
    }
  };

  return (
    <div className="products">
      <h2>Products</h2>
      <div className="product-list">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>{p.description}</p>
            <button onClick={() => addToCart(p.id)}>Add to Cart</button>
          </div>
        ))}
      </div>
      {/* <a href="/cart">View Cart</a> | <a href="/history">History</a> | <a href="/purchased">Purchased</a> | <a href="/login">Login</a> */}
    </div>
  );
};

export default Products;