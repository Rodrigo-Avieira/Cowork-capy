import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, PlusSquare } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './Home.css';
import logoImg from '../assets/logoCoworkLightMode.jpeg'; 

// Função auxiliar para gerar imagens
const getRandomImage = (id) => {
  return `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=60&random=${id}`;
}

function Home() {
  const navigate = useNavigate();
  const [espacos, setEspacos] = useState([]);

  // Verifica se o usuário é proprietário para mostrar o botão de adicionar
  const userString = localStorage.getItem('user');
  const usuarioLogado = JSON.parse(userString || '{}');
  const isProprietario = usuarioLogado.tipoPerfil === 'PROPRIETARIO';

  useEffect(() => {
    api.get('/espacos')
      .then(response => {
        setEspacos(response.data);
      })
      .catch(error => console.error("Erro ao buscar espaços:", error));
  }, []);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header-top">
        <div className="search-bar">
            <Search size={20} color="#666" />
            <input type="text" placeholder="Buscar" />
        </div>
        
        {/* Botão de Anunciar (Só aparece para Donos) */}
        {isProprietario && (
            <div 
                style={{marginRight: '10px', cursor: 'pointer'}} 
                onClick={() => navigate('/new-space')}
                title="Clique para Anunciar um novo Espaço" 
            >
                <PlusSquare size={28} color="#000" />
            </div>
        )}

        <div className="avatar-mini">
            <img src={logoImg} alt="User" />
        </div>
      </header>

      {/* Tags */}
      <div className="tags-scroll">
        <button className="tag-pill active">♡ Favoritos</button>
        <button className="tag-pill">↺ Histórico</button>
        <button className="tag-pill">📅 Reservas</button>
      </div>

      {/* Título */}
      <div className="section-title">
        <h1>Explore Salas</h1>
        <ChevronRight size={20} />
      </div>
      <h3 className="section-subtitle">Espaços</h3>

      {/* Lista de Cards */}
      <div className="cards-list">
        {espacos.map(espaco => (
          <div 
            key={espaco.id} 
            className="modern-card" 
            onClick={() => navigate(`/details/${espaco.id}`)}
          >
          <div className="card-image-container">
            {/* Tem fotoUrl? Usa. Não tem? Usa o random. */}
            <img 
        src={espaco.fotoUrl ? espaco.fotoUrl : getRandomImage(espaco.id)} 
        alt={espaco.nome} 
            />
          </div>
            <div className="card-info">
                <span className="card-category">Reuniões</span>
                <h3 className="card-name">{espaco.nome}</h3>
                <div className="card-price">
                    R${espaco.precoPorHora}<span>/h</span>
                </div>
            </div>
          </div>
        ))}
      </div>

      <Navbar />
    </div>
  );
}

export default Home;