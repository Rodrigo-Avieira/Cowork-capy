import { useNavigate, useLocation } from 'react-router-dom';
import { Compass, Heart, History, Calendar, User } from 'lucide-react'; // Importando os ícones certos
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Função para trocar a aba na Home
  const goToTab = (tabName) => {
    navigate('/home', { state: { tab: tabName } });
  };

  // Verifica qual aba está ativa para pintar o ícone
  const activeTab = location.state?.tab || 'explorar';

  return (
    <div className="navbar">
      {/* 1. EXPLORAR (Bússola) */}
      <div 
        className={`nav-item ${activeTab === 'explorar' ? 'active' : ''}`} 
        onClick={() => goToTab('explorar')}
        title="Explorar"
      >
        <Compass size={24} />
      </div>

      {/* 2. FAVORITOS (Coração) */}
      <div 
        className={`nav-item ${activeTab === 'favoritos' ? 'active' : ''}`} 
        onClick={() => goToTab('favoritos')}
        title="Favoritos"
      >
        <Heart size={24} />
      </div>

      {/* 3. HISTÓRICO (Relógio/History) - O que estava faltando */}
      <div 
        className={`nav-item ${activeTab === 'historico' ? 'active' : ''}`} 
        onClick={() => goToTab('historico')}
        title="Histórico"
      >
        <History size={24} />
      </div>

      {/* 4. RESERVAS (Calendário) */}
      <div 
        className={`nav-item ${activeTab === 'reservas' ? 'active' : ''}`} 
        onClick={() => goToTab('reservas')}
        title="Reservas Futuras"
      >
        <Calendar size={24} />
      </div>

      {/* 5. PERFIL (Bonequinho) */}
      <div 
        className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`} 
        onClick={() => navigate('/profile')}
        title="Perfil"
      >
        <User size={24} />
      </div>
    </div>
  );
}

export default Navbar;