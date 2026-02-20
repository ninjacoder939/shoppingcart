import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
const API = import.meta.env.VITE_API_URL;

const PaymentCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get('order_id');

  useEffect(() => {
    if (orderId) {
      //axios.post('http://localhost:5000/verify-payment', { orderId }, {
      axios.post(`${API}/verify-payment`, { orderId }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      }).then(res => {
        alert(`Payment ${res.data.status}`);
        navigate('/history');
      }).catch(() => alert('Error verifying'));
    }
  }, [orderId]);

  return <div>Processing payment...</div>;
};

export default PaymentCallback;