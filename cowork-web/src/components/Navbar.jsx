import { Home, Compass, ShoppingCart, Bell, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Função auxiliar para verificar rota ativa
  const isActive = (path) => location.pathname === path ? 'nav-item active' : 'nav-item';

  return (
    <div className="bottom-navbar">
      <div className={isActive('/home')} onClick={() => navigate('/home')}>
        <Home size={24} />
      </div>
      
      <div className="nav-item">
        <Compass size={24} />
      </div>

      <div className="nav-item">
        <ShoppingCart size={24} />
      </div>

      <div className="nav-item">
        <Bell size={24} />
      </div>

      <div className="nav-item">
        <User size={24} />
      </div>
    </div>
  );
}

export default Navbar;