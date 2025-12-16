import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, LogOut, Save } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './Profile.css'; // Vamos criar esse CSS abaixo

function Profile() {
  const navigate = useNavigate();
  
  // Pega o usuário do LocalStorage
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  
  // Estados do formulário
  const [formData, setFormData] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    telefone: '',
    senha: '' // Senha começa vazia
  });

  useEffect(() => {
    // Ao carregar, busca os dados atualizados do banco (para garantir)
    if (user.id) {
        api.get('/usuarios').then(res => {
            // Truque: busca todos e acha o meu (num app real teria endpoint /me)
            const meuPerfil = res.data.find(u => u.id === user.id);
            if (meuPerfil) {
                setFormData({
                    nome: meuPerfil.nome || '',
                    sobrenome: meuPerfil.sobrenome || '',
                    email: meuPerfil.email || '',
                    telefone: meuPerfil.telefone || '',
                    senha: ''
                });
            }
        });
    }
  }, [user.id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
      try {
          // Envia pro backend
          const res = await api.put(`/usuarios/${user.id}`, formData);
          
          // Atualiza o localStorage com os dados novos
          localStorage.setItem('user', JSON.stringify(res.data));
          alert("Perfil atualizado com sucesso! ✅");
      } catch (error) {
          console.error(error);
          alert("Erro ao atualizar perfil.");
      }
  };

  const handleLogout = () => {
      localStorage.removeItem('user');
      navigate('/');
  };

  return (
    <div className="profile-container">
      <div className="header-simple">
        <ChevronLeft size={24} onClick={() => navigate(-1)} style={{cursor: 'pointer'}} />
        <h1>Meu Perfil</h1>
        <LogOut size={24} color="red" onClick={handleLogout} style={{cursor: 'pointer'}} />
      </div>

      <div className="profile-avatar-section">
        <div className="avatar-wrapper">
             {/* Foto gerada automaticamente baseada no ID */}
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} alt="Avatar" />
            <div className="camera-icon">
                <Camera size={18} color="white" />
            </div>
        </div>
        <h3>{formData.nome} {formData.sobrenome}</h3>
        <span className="badge-role">{user.tipoPerfil || 'CLIENTE'}</span>
      </div>

      <div className="form-section">
        <div className="input-group">
            <label>Nome</label>
            <input name="nome" value={formData.nome} onChange={handleChange} />
        </div>
        
        <div className="input-group">
            <label>Sobrenome</label>
            <input name="sobrenome" value={formData.sobrenome} onChange={handleChange} placeholder="Adicionar sobrenome" />
        </div>

        <div className="input-group">
            <label>Email</label>
            <input name="email" value={formData.email} disabled className="disabled-input" />
        </div>

        <div className="input-group">
            <label>Telefone</label>
            <input name="telefone" value={formData.telefone} onChange={handleChange} placeholder="(XX) 99999-9999" />
        </div>

        <div className="input-group">
            <label>Nova Senha (Opcional)</label>
            <input name="senha" type="password" value={formData.senha} onChange={handleChange} placeholder="Digite para alterar" />
        </div>
      </div>

      <div className="fixed-footer">
        <button className="btn-rent" onClick={handleSave}>
            <Save size={20} style={{marginRight: 8}} /> 
            Salvar Alterações
        </button>
      </div>

      <Navbar />
    </div>
  );
}

export default Profile;