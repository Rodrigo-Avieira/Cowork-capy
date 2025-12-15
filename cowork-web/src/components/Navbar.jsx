import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Compass, ShoppingCart, Bell, User } from 'lucide-react'; // Voltei o ShoppingCart já que vc chamou de Carrinho
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Função auxiliar para navegar mandando o estado da aba
  const goToTab = (tabName) => {
    navigate('/home', { state: { tab: tabName } });
  };

  // Verifica se a rota é /home (para destacar ícones que levam pra lá)
  const isHome = location.pathname === '/home';
  
  // Função visual para saber se o ícone está ativo baseado na aba atual (se estivermos na home)
  // Nota: Para ler o state aqui seria complexo, vamos simplificar:
  // Se estiver na Home, vamos assumir que o usuário clicou para navegar.
  
  return (
    <div className="bottom-navbar">
      
      {/* 1. Home -> Favoritos */}
      <div 
        className="nav-item" 
        onClick={() => goToTab('favoritos')}
      >
        <Home size={24} color={isHome && location.state?.tab === 'favoritos' ? '#000' : '#888'} />
      </div>
      
      {/* 2. Bússola -> Explorar */}
      <div 
        className="nav-item"
        onClick={() => goToTab('explorar')}
      >
        <Compass size={24} color={(!location.state?.tab || location.state?.tab === 'explorar') && isHome ? '#000' : '#888'} />
      </div>

      {/* 3. Carrinho -> Reservas */}
      <div 
        className="nav-item"
        onClick={() => goToTab('reservas')}
      >
        <ShoppingCart size={24} color={location.state?.tab === 'reservas' ? '#000' : '#888'} />
      </div>

      {/* 4. Notificações (Placeholder) */}
      <div className="nav-item" onClick={() => alert("Em breve: Lembretes de Boletos e Agendamentos!")}>
        <Bell size={24} color="#888" />
      </div>

      {/* 5. Perfil (Rota separada) */}
      <div 
        className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`}
        onClick={() => navigate('/profile')}
      >
        <User size={24} color={location.pathname === '/profile' ? '#000' : '#888'} />
      </div>

    </div>
  );
}

export default Navbar;