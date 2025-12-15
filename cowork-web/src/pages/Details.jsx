import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Bookmark } from 'lucide-react';
import api from '../services/api';
import './Details.css';

const getRandomImage = (id) => `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80&random=${id}`;

function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [espaco, setEspaco] = useState(null);
  const [isFavorited, setIsFavorited] = useState(false);

  const userString = localStorage.getItem('user');
  const usuarioLogado = JSON.parse(userString || '{}');

  useEffect(() => {
    // 1. Carrega o Espaço
    api.get('/espacos').then(response => {
       const encontrado = response.data.find(item => item.id == id);
       setEspaco(encontrado);
    });

    // 2. Verifica se JÁ é favorito
    if (usuarioLogado.id) {
        api.get(`/usuarios/${usuarioLogado.id}/favoritos`).then(res => {
            // Se o ID deste espaço estiver na lista de favoritos do usuário...
            const jaCurtiu = res.data.some(fav => fav.id == id);
            setIsFavorited(jaCurtiu);
        });
    }
  }, [id]);

  const toggleFavoritar = async () => {
      if (!usuarioLogado.id) return alert("Faça login!");

      try {
          if (isFavorited) {
              // REMOVER
              await api.delete(`/usuarios/${usuarioLogado.id}/favoritos/${id}`);
              setIsFavorited(false); // Apaga a bandeira
          } else {
              // ADICIONAR
              await api.post(`/usuarios/${usuarioLogado.id}/favoritos/${id}`);
              setIsFavorited(true); // Acende a bandeira
              alert("Salvo nos Favoritos!");
          }
      } catch (error) {
          console.error("Erro", error);
      }
  };

  if (!espaco) return <div style={{padding: 20}}>Carregando...</div>;

  return (
    <div className="details-container">
      <div className="back-button" onClick={() => navigate(-1)}>
        <ChevronLeft size={24} color="#000" />
      </div>

      <img src={espaco.fotoUrl || getRandomImage(espaco.id)} alt={espaco.nome} className="details-banner" />

      <div className="details-content">
        <div className="title-row">
            <h1>{espaco.nome}</h1>
            <div className="price-tag">R${espaco.precoPorHora}<span>/h</span></div>
        </div>
        <p className="location-text">{espaco.endereco}</p>

        <div className="meta-tags">
            <span className="tag-black">Reuniões</span>
            <div className="rating"><Star size={16} fill="#FFD700" color="#FFD700" /><span>4.8</span></div>
        </div>

        <div className="section-block">
            <h3>Descrição</h3>
            <p className="text-desc">{espaco.descricao || "Sem descrição."}</p>
        </div>
      </div>

      <div className="fixed-footer">
        {/* Bandeirinha que muda de cor */}
        <div 
            className="bookmark-btn" 
            onClick={toggleFavoritar}
            style={{backgroundColor: isFavorited ? '#000' : 'white', transition: '0.3s'}}
        >
            <Bookmark size={24} color={isFavorited ? 'white' : '#000'} fill={isFavorited ? 'white' : 'none'}/>
        </div>

        <button className="btn-rent" onClick={() => navigate(`/booking/${espaco.id}`)}>
            Alugar agora
        </button>
      </div>
    </div>
  );
}

export default Details;