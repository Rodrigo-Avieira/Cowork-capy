import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Upload, DollarSign, Users, MapPin } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './NewSpace.css';

function NewSpace() {
  const navigate = useNavigate();
  
  // Pega usuário logado
  const userString = localStorage.getItem('user');
  const usuarioLogado = JSON.parse(userString || '{}');

  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    precoPorHora: '',
    endereco: '',
    capacidade: '',
    fotoUrl: ''
  });

  // NOVO: Estado para controlar se a imagem deu erro ao carregar
  const [imageError, setImageError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    // NOVO: Se mudou a URL, reseta o erro para tentar carregar de novo
    if (e.target.name === 'fotoUrl') {
      setImageError(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuarioLogado.id) {
        alert("Erro: Você precisa estar logado para anunciar.");
        return;
    }

    // Monta o objeto que o Java espera (EspacoRequest)
    const payload = {
        ...formData,
        proprietarioId: usuarioLogado.id,
        precoPorHora: parseFloat(formData.precoPorHora),
        capacidade: parseInt(formData.capacidade)
    };

    try {
        await api.post('/espacos', payload);
        alert("Espaço anunciado com sucesso! 🎉");
        navigate('/home');
    } catch (error) {
        console.error("Erro ao criar espaço:", error);
        alert("Erro ao criar anúncio. Verifique os dados.");
    }
  };

  return (
    <div className="new-space-container">
      <div className="header-simple">
        <ChevronLeft size={24} onClick={() => navigate(-1)} style={{cursor: 'pointer'}} />
        <h1>Anunciar Sala</h1>
      </div>

      <form onSubmit={handleSubmit} className="form-scroll">
        
        {/* Input de Nome */}
        <div className="input-group">
            <label>Nome do Espaço</label>
            <input name="nome" value={formData.nome} onChange={handleChange} placeholder="Ex: Sala de Reunião Alpha" required />
        </div>

        {/* Input de URL da Foto com Prévia Dinâmica */}
        <div className="input-group">
            <label>URL da Foto (Cole um link de imagem)</label>
            <div className="input-with-icon">
                <Upload size={20} color="#666"/>
                <input 
                    name="fotoUrl" 
                    value={formData.fotoUrl} 
                    onChange={handleChange} 
                    placeholder="https://..." 
                />
            </div>

            {/* --- PRÉVIA DA IMAGEM CORRIGIDA --- */}
            {/* Só mostra se tiver URL E se a imagem tiver carregado sem erros */}
            {formData.fotoUrl && !imageError && (
                <div style={{marginTop: '15px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #eee'}}>
                    <img 
                        src={formData.fotoUrl} 
                        alt="Prévia" 
                        style={{width: '80%', height: '400px', objectFit: 'scale-down', display: 'block'}}
                        // Se der erro, atualiza o estado para esconder tudo
                        onError={() => setImageError(true)} 
                    />
                    <p style={{fontSize: '0.8rem', color: '#666', textAlign: 'center', padding: '5px', background: '#f0f0f0', margin: 0}}>
                        Prévia da Imagem
                    </p>
                </div>
            )}
        </div>

        {/* Preço e Capacidade na mesma linha */}
        <div className="row-inputs">
            <div className="input-group">
                <label>Preço / Hora</label>
                <div className="input-with-icon">
                    <DollarSign size={20} color="#666"/>
                    <input name="precoPorHora" type="number" value={formData.precoPorHora} onChange={handleChange} placeholder="0.00" required />
                </div>
            </div>

            <div className="input-group">
                <label>Capacidade</label>
                <div className="input-with-icon">
                    <Users size={20} color="#666"/>
                    <input name="capacidade" type="number" value={formData.capacidade} onChange={handleChange} placeholder="Pessoas" required />
                </div>
            </div>
        </div>

        {/* Endereço */}
        <div className="input-group">
            <label>Localização</label>
            <div className="input-with-icon">
                <MapPin size={20} color="#666"/>
                <input name="endereco" value={formData.endereco} onChange={handleChange} placeholder="Endereço completo" required />
            </div>
        </div>

        {/* Descrição */}
        <div className="input-group">
            <label>Descrição</label>
            <textarea 
                name="descricao" 
                value={formData.descricao} 
                onChange={handleChange} 
                placeholder="Descreva as comodidades (Wifi, Ar condicionado...)" 
                rows="4"
            />
        </div>

        <div className="fixed-footer">
            <button type="submit" className="btn-rent">
                Publicar Anúncio
            </button>
        </div>

      </form>
      <Navbar />
    </div>
  );
}

export default NewSpace;