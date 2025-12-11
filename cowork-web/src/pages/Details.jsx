import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Bookmark } from 'lucide-react';
import api from '../services/api';
import './Details.css';

// Função para gerar a mesma imagem aleatória baseada no ID
const getRandomImage = (id) => `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80&random=${id}`;

function Details() {
  const { id } = useParams(); // Pega o número da URL (ex: /details/1)
  const navigate = useNavigate();
  const [espaco, setEspaco] = useState(null);

  useEffect(() => {
    // Busca todos e filtra o correto (Solução temporária enquanto não criamos o endpoint GET /espacos/{id})
    api.get('/espacos')
       .then(response => {
           const encontrado = response.data.find(item => item.id == id);
           setEspaco(encontrado);
       });
  }, [id]);

  if (!espaco) return <div style={{padding: 20}}>Carregando detalhes...</div>;

  return (
    <div className="details-container">
      {/* Botão Voltar */}
      <div className="back-button" onClick={() => navigate(-1)}>
        <ChevronLeft size={24} color="#000" />
      </div>

      {/* Foto Principal */}
      <img 
        src={espaco.fotoUrl ? espaco.fotoUrl : getRandomImage(espaco.id)} 
        alt={espaco.nome} 
        className="details-banner" 
      />

      {/* Conteúdo Sobreposto */}
      <div className="details-content">
        <div className="title-row">
            <h1>{espaco.nome}</h1>
            <div className="price-tag">
                R${espaco.precoPorHora}<span>/h</span>
            </div>
        </div>

        <p className="location-text">{espaco.endereco}</p>

        {/* Tags e Avaliação (Mockado para ficar igual ao wireframe) */}
        <div className="meta-tags">
            <span className="tag-black">Reuniões</span>
            <div className="rating">
                <Star size={16} fill="#FFD700" color="#FFD700" />
                <span>4.8 (500 avaliações)</span>
            </div>
        </div>

        <div className="section-block">
            <h3>Descrição</h3>
            <p className="text-desc">
                {espaco.descricao || "Este espaço conta com uma ótima infraestrutura para sua equipe."}
            </p>
        </div>

        <div className="section-block">
            <h3>Capacidade</h3>
            <p className="text-desc">Até {espaco.capacidadeMaxima} pessoas</p>
        </div>
      </div>

      {/* Rodapé Fixo */}
      <div className="fixed-footer">
        <div className="bookmark-btn">
            <Bookmark size={24} />
        </div>
        <button className="btn-rent" onClick={() => navigate(`/booking/${espaco.id}`)}>
            Alugar agora
        </button>
      </div>
    </div>
  );
}

export default Details;