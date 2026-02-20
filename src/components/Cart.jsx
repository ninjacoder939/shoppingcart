import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();



  useEffect(() => {
    if (!localStorage.getItem('token')) return navigate('/login');
      axios.get('http://localhost:5000/cart', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    }).then(res => {
      setCart(res.data);
      setLoading(false);
    }).catch(err => {
      alert('Error fetching cart', err);
      setLoading(false);
    });
  }, [navigate]);

  // lets calculate total amount
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Update quantity ( +1 or -1 )
  const updateQuantity = async (cartId, newQuantity) => {
    if (newQuantity < 1) return; // prevent going below 1 (or allow 0 to remove?)

    try {
      await axios.put(
        'http://localhost:5000/cart/update',
        { cart_id: cartId, quantity: newQuantity },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );

      // Optimistic update in UI
      setCart((prev) =>
        prev.map((item) =>
          item.id === cartId ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update quantity');
    }
  };


  // Remove item from cart
  const removeItem = async (cartId) => {
    if (!window.confirm('Remove this item?')) return;

    try {
      await axios.delete(`http://localhost:5000/cart/${cartId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });

      setCart((prev) => prev.filter((item) => item.id !== cartId));
    } catch (err) {
      console.error('Remove failed:', err);
      alert('Failed to remove item');
    }
  };

  const handleCheckout = async () => {
    if(cart.length === 0) {
        return alert('Cart is empty');
    } 
    navigate('/checkout'); 
    /* this is not needed as next page will do that
    try {
      const res = await axios.post('http://localhost:5000/checkout', {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      window.location.href = res.data.redirectUrl; // Redirect to PhonePe
    } catch (err) {
      console.log("Checkout Error:", err);
      alert('Payment Initiation Failed, try again.');
    }
    */
  };

  if (loading) return <div>Loading your cart...</div>;

  return (
    <div className="cart-container">
      <h2>Your Cart </h2>
      {cart.length === 0 ? (
        <div> <p>Your cart is empty.</p>
        <button onClick={() => navigate('/')} className="continue-shopping">
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price.toFixed(2)}</p>
                </div>

                <div className="quantity-control">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="qty-btn minus"
                  >
                    –
                  </button>
                  <span className="qty-display">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="qty-btn plus"
                  >
                    +
                  </button>
                </div>

                <div className="item-subtotal">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="total-line">
              <strong>Total Amount:</strong>
              <strong>₹{totalAmount.toFixed(2)}</strong>
            </div>
            <button onClick={handleCheckout} className="checkout-btn">
              Proceed to Checkout with PhonePe
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;