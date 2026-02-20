import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';
import V3Card from './V3Card';
const API = import.meta.env.VITE_API_URL;

const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Goa", "Gujarat", "Haryana",  "Himachal Pradesh",  "Jammu and Kashmir", "Jharkhand",  "Karnataka",  "Kerala",  "Ladakh",  "Lakshadweep",
  "Madhya Pradesh",  "Maharashtra",  "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Puducherry",  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",  "Uttarakhand", "West Bengal"
];  


const Checkout = () => {
  // Add state for session ID
  const [paymentSessionId, setPaymentSessionId] = useState(null);
  const [showCardForm, setShowCardForm] = useState(false);
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: 'Gujarat', // default for Vadodara
    pincode: '',
    landmark: '',
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
      if (!window.Cashfree) {
        const script = document.createElement('script');
        script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
        script.async = true;
        script.onload = () => console.log("Cashfree SDK loaded successfully");
        script.onerror = () => console.error("Cashfree SDK failed to load");
        document.body.appendChild(script);
      }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    axios
      //.get('http://localhost:5000/cart', {
      .get(`${API}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCart(res.data);
        setLoading(false);
      })
      .catch((error) => {
        alert('Failed to load cart', error);
        navigate('/cart');
      });
  }, [navigate]);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handlePhoneChange = (e) => {
      const value = e.target.value;
      
      // Allow only: digits, space, hyphen, plus
      if (/^[0-9+\-\s]*$/.test(value)) {
        setFormData({ ...formData, phone: value });
      }
      // If invalid char typed → ignore it (no update)
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.fullName || !formData.phone || !formData.address || !formData.pincode) {
      alert('Please fill all required fields');
      return;
    }

    // for pincode validation, we can use a regex pattern for Indian PIN codes
    if (!/^[1-9][0-9]{5}$/.test(formData.pincode)) {
      alert('Please enter a valid 6-digit Indian PIN code');
      return;
    }

    // for phone number validation, we can allow digits, spaces, hyphens, and + for country code
    const cleanedPhone = formData.phone.replace(/[\s\-]/g, '');

    if (!cleanedPhone) {
      alert('Phone number is required');
      return;
    }

    if (!/^[0-9+]{10,13}$/.test(cleanedPhone)) {
      alert('Invalid phone number. Use only digits, +, space, hyphen. Indian numbers usually 10 digits or +91...');
      return;
    }

    // Optional: enforce Indian format
    if (!cleanedPhone.startsWith('+91') && cleanedPhone.length !== 10) {
      alert('Please use 10-digit Indian number or full international format (+91...)');
      return;
    }



    try {
      const token = localStorage.getItem('token');

      // Step 1: Send address to backend (create/update order with address)
      const addressResponse = await axios.post(
        //'http://localhost:5000/checkout/address',
        `${API}/checkout/address`,
        { shippingAddress: formData },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Address saved response:", addressResponse.data);

      
      // Open cashfree checkout
      const res = await axios.post(
        //'http://localhost:5000/checkout',
        `${API}/checkout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      //const { paymentSessionId } = res.data;
      console.log("Checkout response:", res.data);
      console.log(".... res ....", res);

      const { orderId, amount, paymentSessionId} = res.data;
      setPaymentSessionId(paymentSessionId);
      console.log(".. amount ..", amount); 
      console.log("_________________________________________________________");
      console.log(".. paymentSessionId ...", paymentSessionId);
      // commented as i want to put card form here 
      // Step 2: Show custom card form (set a state)
      setShowCardForm(true);  // show card form after address is saved and session ID is received
      /*
      // Open Cashfree checkout
      const cashfree = new window.Cashfree;
      console.log("... here i came ..");
      cashfree.checkout({
          paymentSessionId:paymentSessionId,
          redirectTarget: "_self",
          onSuccess: async (data) => {
              alert("Payment success data ::", data);
              await axios.post('/verify-payment', { orderId: data.order_id }, { headers: { Authorization: `Bearer ${token}` } });
              alert("Payment successful!");
              navigate('/history');
          },
          onFailure: (data) => { 
            alert("Payment failed: " + data.error_description);
          },
          // Optional: prefill if you have user data
          prefill: {
            name: formData.fullName,
            contact: formData.phone.replace(/\D/g, ''),
            email: "test@example.com",
          },
      });

      */
    } catch (err) {
        console.error("Checkout flow failed:", err.response?.data || err.message);
        alert(
          err.response?.data?.message ||
          "Checkout failed. Please check your details and try again."
        );
    }
  };

  if (loading) return <div>Loading checkout...</div>;

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="order-summary">
        <h3>Order Summary</h3>
        {cart.map((item) => (
          <div key={item.id}>
            {item.name} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}
          </div>
        ))}
        <strong>Total: ₹{totalAmount.toFixed(2)}</strong>
      </div>

      <form onSubmit={handleSubmit} className="shipping-form">
        <h3>Shipping Address</h3>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name *"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number * (e.g. +91 81234 12345)"
          value={formData.phone}
          onChange={handlePhoneChange}
          maxLength={15}
          inputMode="tel"
          pattern="[0-9+\s\-]*"
          required
          title="Enter a valid phone number (digits, spaces, hyphens, + allowed)"
        />
        {phoneError && <p className="error-text">{phoneError}</p>}
        <textarea
          name="address"
          placeholder="Flat/House No, Street, Area *"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="landmark"
          placeholder="Landmark (optional)"
          value={formData.landmark}
          onChange={handleChange}
        />
        <input
          type="text"
          name="city"
          placeholder="City *"
          value={formData.city}
          onChange={handleChange}
          required
        />
        {/*}
        <input
          type="text"
          name="state"
          placeholder="State *"
          value={formData.state}
          onChange={handleChange}
          required
        />
        */}

        <div className="form-group">
        <label htmlFor="state">State / Union Territory *</label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            >
              <option value="">-- Select State --</option>
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
        </div>

        <input
          type="text"
          name="pincode"
          maxLength={6}
          pattern="[1-9][0-9]{5}"
          placeholder="PIN Code *"
          value={formData.pincode}
          onChange={handleChange}
          required
        />

        <button type="submit" className="pay-btn">
          Proceed to Pay with PhonePe
        </button>
      </form>
        {/* Custom card form - shown after address save */}
        {showCardForm && (
          <V3Card paymentSessionId={paymentSessionId} />
        )}
    </div>
  );
};

export default Checkout;