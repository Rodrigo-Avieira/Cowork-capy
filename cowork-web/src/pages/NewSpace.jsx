import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import api from '../services/api';
import './Login.css'; // Reaproveitando o CSS do Login para ficar bonito

function NewSpace() {
  const navigate = useNavigate();
  
  // Pegamos o usuário logado para saber quem é o dono
  const userString = localStorage.getItem('user');
  const usuarioLogado = JSON.parse(userString || '{}');

  const [formData, setFormData] = useState({
  nome: '',
  descricao: '',
  endereco: '',
  precoPorHora: '',
  capacidadeMaxima: '',
  fotoUrl: '' // <--- NOVO
});

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuarioLogado.id) {
        alert("Você precisa estar logado!");
        navigate('/');
        return;
    }

    try {
        // Envia para o Java (POST /api/espacos)
        await api.post('/espacos', {
            ...formData,
            proprietarioId: usuarioLogado.id // O ID real do dono!
        });

        alert("Espaço cadastrado com sucesso!");
        navigate('/home'); // Volta pra Home para ver o novo espaço
    } catch (error) {
        console.error(error);
        alert("Erro ao cadastrar espaço.");
    }
  };

  return (
    <div className="container">
      <div className="login-card" style={{marginTop: '20px', marginBottom: '80px'}}>
        
        <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px'}}>
            <ChevronLeft style={{cursor:'pointer'}} onClick={() => navigate(-1)}/>
            <h2 style={{margin: 0}}>Anunciar Espaço</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome do Espaço</label>
            <input 
              className="input-field" 
              placeholder="Ex: Sala de Reunião Premium"
              value={formData.nome}
              onChange={e => setFormData({...formData, nome: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>URL da Foto (Opcional)</label>
            <input 
                className="input-field" 
                placeholder="Cole aqui o link da imagem (https://...)"
                value={formData.fotoUrl}
                onChange={e => setFormData({...formData, fotoUrl: e.target.value})}
            />
            {/* Previewzinho para ele ver se o link funciona */}
            {formData.fotoUrl && (
                <img 
                    src={formData.fotoUrl} 
                    alt="Preview" 
                    style={{width: '100%', height: '150px', objectFit: 'cover', marginTop: '10px', borderRadius: '8px'}} 
                    onError={(e) => e.target.style.display = 'none'} // Esconde se o link for quebrado
                />
            )}
            </div>

          <div className="form-group">
            <label>Descrição</label>
            <textarea 
              className="input-field" 
              placeholder="Descreva o local..."
              rows="3"
              value={formData.descricao}
              onChange={e => setFormData({...formData, descricao: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Endereço</label>
            <input 
              className="input-field" 
              placeholder="Rua, Número, Bairro"
              value={formData.endereco}
              onChange={e => setFormData({...formData, endereco: e.target.value})}
              required
            />
          </div>

          <div style={{display: 'flex', gap: '15px'}}>
            <div className="form-group" style={{flex: 1}}>
                <label>Preço/Hora (R$)</label>
                <input 
                  type="number"
                  className="input-field" 
                  placeholder="50.00"
                  value={formData.precoPorHora}
                  onChange={e => setFormData({...formData, precoPorHora: e.target.value})}
                  required
                />
            </div>
            <div className="form-group" style={{flex: 1}}>
                <label>Capacidade</label>
                <input 
                  type="number"
                  className="input-field" 
                  placeholder="10"
                  value={formData.capacidadeMaxima}
                  onChange={e => setFormData({...formData, capacidadeMaxima: e.target.value})}
                  required
                />
            </div>
          </div>

          <button type="submit" className="btn-black">
            Publicar Anúncio
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewSpace;