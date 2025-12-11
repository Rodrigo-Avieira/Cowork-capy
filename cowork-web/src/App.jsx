import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home'; 
import Details from './pages/Details';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import Success from './pages/Success';
import NewSpace from './pages/NewSpace';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Nova Rota */}
        <Route path="/home" element={<Home />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/new-space" element={<NewSpace />} />
      </Routes>
    </Router>
  );
}

export default App;