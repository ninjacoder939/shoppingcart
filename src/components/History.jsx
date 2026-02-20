import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
const API = import.meta.env.VITE_API_URL;

const History = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  let dummyString = Date.now(); // this is dummy string to trigger useEffect on component load, since we don't have any dynamic params to watch for in this component. In real app, we would fetch history data and set it in state, then watch that state here.
  let showHistory = dummyString.toString();


  useEffect(() => {
    if (showHistory) {
      //axios.post('http://localhost:5000/history', {
      axios.post(`${API}/history`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      }).then(res => {
        alert(`Payment ${res.data.status}`);
        navigate('/history');
      }).catch(() => alert('Error verifying'));
    }
  }, [showHistory]);

  return <div>History ..</div>;
};

export default History;