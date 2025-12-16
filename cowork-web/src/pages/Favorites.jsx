import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './Favorites.css'; 

function Favorites() {
  const navigate = useNavigate();
  const [favoritos, setFavoritos] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.id) {
        api.get(`/usuarios/${user.id}/favoritos`)
           .then(res => setFavoritos(res.data))
           .catch(err => console.error(err));
    }
  }, [user.id]);

  const handleRemove = async (espacoId) => {
      try {
          // Chama o DELETE explicitamente
          await api.delete(`/usuarios/${user.id}/favoritos/${espacoId}`);
          
          // Atualiza a lista na hora (Remove visualmente sem precisar recarregar)
          setFavoritos(prev => prev.filter(espaco => espaco.id !== espacoId));
          
      } catch (error) {
          console.error("Erro ao remover favorito:", error);
          alert("Erro ao remover.");
      }
  };

  return (
    <div className="favorites-container">
      {/* ... header ... */}

      <div className="favorites-grid">
        {favoritos.length === 0 ? (
            <p>Você ainda não tem favoritos.</p>
        ) : (
            favoritos.map(espaco => (
                <div key={espaco.id} className="card-favorito">
                    <img src={espaco.fotoUrl} alt={espaco.nome} />
                    <div className="card-info">
                        <h3>{espaco.nome}</h3>
                        <p>R$ {espaco.precoPorHora}/h</p>
                        
                        {/* Botão de Remover (Coração Quebrado ou Lixeira) */}
                        <div 
                            className="remove-btn" 
                            onClick={() => handleRemove(espaco.id)}
                            title="Remover dos favoritos"
                        >
                            <Heart fill="red" color="red" size={24} />
                        </div>
                    </div>
                </div>
            ))
        )}
      </div>
      <Navbar />
    </div>
  );
}

export default Favorites;