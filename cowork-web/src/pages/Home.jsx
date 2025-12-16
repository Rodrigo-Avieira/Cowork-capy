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
  
  // Dados do Usuário
  const userString = localStorage.getItem('user');
  const usuarioLogado = JSON.parse(userString || '{}');
  const isProprietario = usuarioLogado.tipoPerfil === 'ANFITRIAO' || usuarioLogado.tipoPerfil === 'PROPRIETARIO';

  // Estados
  const [activeTab, setActiveTab] = useState('explorar'); 
  const [espacos, setEspacos] = useState([]);
  const [minhasReservas, setMinhasReservas] = useState([]);
  const [meuHistorico, setMeuHistorico] = useState([]); 
  const [favoritosIds, setFavoritosIds] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Sincroniza a Navbar com a Home
  useEffect(() => {
    if (location.state && location.state.tab) {
        setActiveTab(location.state.tab);
    }
  }, [location]); 
  
  // 2. Lógica Unificada de Carregamento (Corrige o sumiço das reservas)
  useEffect(() => {
    // A. Sempre carrega a lista de IDs favoritos para pintar os corações
    if (usuarioLogado.id) {
        api.get(`/usuarios/${usuarioLogado.id}/favoritos`)
           .then(res => {
               const idsNumericos = res.data.map(e => Number(e.id));
               setFavoritosIds(idsNumericos);
               
               // Se a aba for favoritos, já atualiza a lista visual
               if (activeTab === 'favoritos') {
                   setEspacos(res.data);
               }
           })
           .catch(console.error);
    }

    // B. Lógica por Aba
    if (activeTab === 'explorar') {
        api.get('/espacos').then(res => setEspacos(res.data));
    } 
    else if ((activeTab === 'reservas' || activeTab === 'historico') && usuarioLogado.id) {
        // C. Lógica Simplificada para Reservas (Resolve o problema de datas)
        api.get(`/reservas/locatario/${usuarioLogado.id}`)
        .then(res => {
            const hoje = new Date().toISOString().split('T')[0]; // Pega data "2025-12-15"
            const lista = res.data;

            // Compara STRING com STRING (Mais seguro para apresentação)
            const passadas = lista.filter(r => r.dataReserva < hoje);
            const futuras = lista.filter(r => r.dataReserva >= hoje);

            setMinhasReservas(futuras);
            setMeuHistorico(passadas);
        })
        .catch(err => {
            console.error("Erro reservas:", err);
            // Zera listas se der erro (evita crash)
            setMinhasReservas([]);
            setMeuHistorico([]);
        });
    }
  }, [activeTab, usuarioLogado.id]);


  // 3. FUNÇÃO DE FAVORITAR BLINDADA
  const toggleFavorito = async (e, espacoId) => {
    e.stopPropagation(); 
    if (!usuarioLogado.id) return alert("Faça login para favoritar!");

    const idParaSalvar = Number(espacoId);
    const jaEhFavorito = favoritosIds.includes(idParaSalvar);

    try {
        if (jaEhFavorito) {
            await api.delete(`/usuarios/${usuarioLogado.id}/favoritos/${idParaSalvar}`);
            setFavoritosIds(prev => prev.filter(id => id !== idParaSalvar));
            
            if (activeTab === 'favoritos') {
                setEspacos(prev => prev.filter(e => e.id !== idParaSalvar));
            }
        } else {
            await api.post(`/usuarios/${usuarioLogado.id}/favoritos/${idParaSalvar}`);
            setFavoritosIds(prev => [...prev, idParaSalvar]);
        }
    } catch (error) {
        console.error("Erro no favorito:", error);
    }
  };

  const cancelarReserva = async (id) => {
      if (window.confirm("Tem certeza que deseja cancelar esta reserva?")) {
          try {
              await api.delete(`/reservas/${id}`);
              // Remove visualmente da lista sem precisar recarregar
              setMinhasReservas(prev => prev.filter(r => r.id !== id));
              alert("Reserva cancelada!");
          } catch (error) {
              console.error("Erro ao cancelar", error);
              alert("Erro ao cancelar. Tente novamente.");
          }
      }
  };

  // 4. Renderização
  const renderContent = () => {
    // === RESERVAS (FUTURAS) ===
    if (activeTab === 'reservas') {
        if (minhasReservas.length === 0) return <div className="empty-state">Sem reservas futuras.</div>;
        return (
            <div className="reservas-list">
                {minhasReservas.map(reserva => (
                    <div key={reserva.id} className="reserva-card-horizontal">
                        <img src={reserva.espaco?.fotoUrl || getRandomImage(reserva.espaco?.id)} className="reserva-thumb" />
                        <div className="reserva-info">
                            <h4>{reserva.espaco?.nome}</h4>
                            <div className="reserva-meta">
                                <span style={{color: '#009e85', fontWeight: 'bold'}}>Confirmado</span>
                                <span>📅 {reserva.dataReserva}</span>
                                <span>⏰ {reserva.horaInicio} - {reserva.horaFim}</span>
                            </div>
            
            {/* BOTÃO NOVO DE CANCELAR */}
            <button 
                onClick={() => cancelarReserva(reserva.id)}
                style={{
                    marginTop: '10px',
                    padding: '5px 10px',
                    backgroundColor: '#ff4d4d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                }}
            >
                Cancelar Reserva
            </button>

            </div>
            </div>
                ))}
            </div>
        );         
    };

    // === HISTÓRICO (PASSADAS) === 
    if (activeTab === 'historico') {
        if (meuHistorico.length === 0) return <div className="empty-state">Nenhum histórico.</div>;
        return (
            <div className="reservas-list">
                {meuHistorico.map(reserva => (
                    <div key={reserva.id} className="reserva-card-horizontal" style={{opacity: 0.6}}>
                        <img src={reserva.espaco?.fotoUrl || getRandomImage(reserva.espaco?.id)} className="reserva-thumb" />
                        <div className="reserva-info">
                            <h4>{reserva.espaco?.nome}</h4>
                            <div className="reserva-meta">
                                <span>Concluído</span>
                                <span>📅 {reserva.dataReserva}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // === EXPLORAR ou FAVORITOS ===
    if (espacos.length === 0) return <div className="empty-state">Nada encontrado.</div>;

    // --- LÓGICA DE FILTRO (NOVA) ---
    const espacosFiltrados = espacos.filter(espaco => {
        const termo = searchTerm.toLowerCase();
        const nome = espaco.nome?.toLowerCase() || '';
        const endereco = espaco.endereco?.toLowerCase() || '';

        return nome.includes(termo) || endereco.includes(termo);
    });

    if (espacosFiltrados.length === 0) return <div className="empty-state">Nenhuma sala encontrada com esse nome.</div>;

    return (
        <div className="cards-list">
            
            {espacosFiltrados.map(espaco => {
                const isFav = favoritosIds.includes(espaco.id);
                
            
                const mostrarBotaoFavorito = espaco.id > 0; 

                return (
                <div key={espaco.id} className="modern-card" onClick={() => navigate(`/details/${espaco.id}`)}>
                    <div className="card-image-container">
                        <img src={espaco.fotoUrl || getRandomImage(espaco.id)} alt={espaco.nome} />
                        
                        {mostrarBotaoFavorito && (
                            <div className="heart-btn" onClick={(e) => toggleFavorito(e, espaco.id)}>
                                <Heart size={20} color={isFav ? "red" : "gray"} fill={isFav ? "red" : "none"} />
                            </div>
                        )}
                    </div>
                    <div className="card-info">
                        <span className="card-category">Coworking</span>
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
        <div className="search-bar"><Search size={20} color="#666" />
        <input 
            type="text" 
            placeholder="Buscar por nome ou cidade..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        /></div>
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
        <h1>
            {activeTab === 'explorar' && 'Explore Salas'}
            {activeTab === 'favoritos' && 'Meus Favoritos'}
            {activeTab === 'historico' && 'Histórico de Uso'}
            {activeTab === 'reservas' && 'Próximas Reservas'}
        </h1>
        {activeTab === 'explorar' && <ChevronRight size={20} />}
      </div>

      {renderContent()}
      <Navbar />
    </div>
  );
}

export default Home;