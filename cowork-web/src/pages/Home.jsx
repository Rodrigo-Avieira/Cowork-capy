import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, ChevronRight, PlusSquare, Heart } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './Home.css';
import logoImg from '../assets/logoCoworkLightMode.jpeg'; 

const getRandomImage = (id) => `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=60&random=${id}`;

function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const userString = localStorage.getItem('user');
  const usuarioLogado = JSON.parse(userString || '{}');
  const isProprietario = usuarioLogado.tipoPerfil === 'PROPRIETARIO';

  const [activeTab, setActiveTab] = useState('explorar'); 
  const [espacos, setEspacos] = useState([]);
  const [minhasReservas, setMinhasReservas] = useState([]);

  // NOVO EFEITO na Navbar
  useEffect(() => {
    // Se vier algum estado da navegação (ex: { tab: 'reservas' })
    if (location.state && location.state.tab) {
        setActiveTab(location.state.tab);
    }
  }, [location]); // Roda toda vez que a localização muda (clique na navbar)
  
  // NOVO: Lista de IDs dos espaços que eu curti
  const [favoritosIds, setFavoritosIds] = useState([]); 

  const carregarEspacos = () => {
    api.get('/espacos').then(res => setEspacos(res.data));
  }

  // NOVO: Busca apenas os favoritos para pintar os corações
  const carregarMeusFavoritos = () => {
      if (usuarioLogado.id) {
          api.get(`/usuarios/${usuarioLogado.id}/favoritos`)
             .then(res => {
                 // Extrai apenas os IDs (ex: [1, 5, 8])
                 const ids = res.data.map(e => e.id);
                 setFavoritosIds(ids);
                 
                 // Se estivermos na aba favoritos, atualizamos a lista visual tbm
                 if(activeTab === 'favoritos') setEspacos(res.data);
             });
      }
  }

  // Função Inteligente do Coração
  const toggleFavorito = async (e, espacoId) => {
    e.stopPropagation(); 
    if (!usuarioLogado.id) return alert("Faça login para favoritar!");

    const jaEhFavorito = favoritosIds.includes(espacoId);

    try {
        if (jaEhFavorito) {
            // REMOVER (DELETE)
            await api.delete(`/usuarios/${usuarioLogado.id}/favoritos/${espacoId}`);
            // Atualiza a lista visualmente removendo o ID
            setFavoritosIds(prev => prev.filter(id => id !== espacoId));
            if (activeTab === 'favoritos') {
                // Remove o card da tela se estivermos na aba favoritos
                setEspacos(prev => prev.filter(e => e.id !== espacoId));
            }
        } else {
            // ADICIONAR (POST)
            await api.post(`/usuarios/${usuarioLogado.id}/favoritos/${espacoId}`);
            setFavoritosIds(prev => [...prev, espacoId]);
            alert("Salvo nos favoritos!");
        }
    } catch (error) {
        console.error("Erro ao favoritar", error);
    }
  };

  useEffect(() => {
    // Sempre carrega os favoritos para saber o que pintar
    carregarMeusFavoritos();

    if (activeTab === 'explorar') {
        carregarEspacos();
    } else if (activeTab === 'reservas' && usuarioLogado.id) {
        api.get(`/reservas/locatario/${usuarioLogado.id}`)
           .then(res => setMinhasReservas(res.data))
           .catch(err => console.error("Erro reservas", err));
    }
  }, [activeTab]);

  const renderContent = () => {
    if (activeTab === 'reservas') {
        if (minhasReservas.length === 0) return <div className="empty-state">Sem reservas.</div>;
        return (
            <div className="reservas-list">
                {minhasReservas.map(reserva => (
                    <div key={reserva.id} className="reserva-card-horizontal">
                        <img src={reserva.espaco?.fotoUrl || getRandomImage(reserva.espaco?.id)} className="reserva-thumb" />
                        <div className="reserva-info">
                            <h4>{reserva.espaco?.nome}</h4>
                            <div className="reserva-meta">
                                <span>📅 {reserva.dataReserva}</span>
                                <span>⏰ {reserva.horaInicio} - {reserva.horaFim}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (espacos.length === 0) return <div className="empty-state">Nada encontrado.</div>;

    return (
        <div className="cards-list">
            {espacos.map(espaco => {
                // Verifica se este card específico é favorito
                const isFav = favoritosIds.includes(espaco.id);
                
                return (
                <div key={espaco.id} className="modern-card" onClick={() => navigate(`/details/${espaco.id}`)}>
                    <div className="card-image-container">
                        <img src={espaco.fotoUrl || getRandomImage(espaco.id)} alt={espaco.nome} />
                        
                        {/* Botão Coração */}
                        <div className="heart-btn" onClick={(e) => toggleFavorito(e, espaco.id)}>
                            {/* Se for favorito, preenche de vermelho. Se não, só a borda. */}
                            <Heart size={20} color={isFav ? "red" : "gray"} fill={isFav ? "red" : "none"} />
                        </div>
                    </div>
                    <div className="card-info">
                        <span className="card-category">Reuniões</span>
                        <h3 className="card-name">{espaco.nome}</h3>
                        <div className="card-price">R${espaco.precoPorHora}<span>/h</span></div>
                    </div>
                </div>
            )})}
        </div>
    );
  };

  return (
    <div className="app-container">
      <header className="header-top">
        <div className="search-bar"><Search size={20} color="#666" /><input type="text" placeholder="Buscar" /></div>
        {isProprietario && (
            <div style={{marginRight: '10px', cursor: 'pointer'}} onClick={() => navigate('/new-space')} title="Anunciar">
                <PlusSquare size={28} color="#000" />
            </div>
        )}
        <div className="avatar-mini"><img src={logoImg} alt="User" /></div>
      </header>

      <div className="tags-scroll">
        <button className={`tag-pill ${activeTab === 'explorar' ? 'active' : ''}`} onClick={() => setActiveTab('explorar')}>🏠 Explorar</button>
        <button className={`tag-pill ${activeTab === 'favoritos' ? 'active' : ''}`} onClick={() => setActiveTab('favoritos')}>♡ Favoritos</button>
        <button className={`tag-pill ${activeTab === 'historico' ? 'active' : ''}`} onClick={() => setActiveTab('historico')}>↺ Histórico</button>
        <button className={`tag-pill ${activeTab === 'reservas' ? 'active' : ''}`} onClick={() => setActiveTab('reservas')}>📅 Reservas</button>
      </div>

      <div className="section-title">
        <h1>{activeTab === 'explorar' ? 'Explore Salas' : 'Minhas Atividades'}</h1>
        {activeTab === 'explorar' && <ChevronRight size={20} />}
      </div>

      {renderContent()}
      <Navbar />
    </div>
  );
}

export default Home;