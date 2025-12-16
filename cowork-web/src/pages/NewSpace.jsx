import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Upload, DollarSign, Users, MapPin } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './NewSpace.css'; // Vamos criar/atualizar esse CSS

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
        proprietarioId: usuarioLogado.id, // OBRIGATÓRIO agora
        precoPorHora: parseFloat(formData.precoPorHora), // Garante que é número
        capacidade: parseInt(formData.capacidade) // Garante que é número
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

        {/* Input de URL da Foto (Simplificado pro MVP) */}
        <div className="input-group">
            <label>URL da Foto (Cole um link de imagem)</label>
            <div className="input-with-icon">
                <Upload size={20} color="#666"/>
                <input name="fotoUrl" value={formData.fotoUrl} onChange={handleChange} placeholder="https://..." />
            </div>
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