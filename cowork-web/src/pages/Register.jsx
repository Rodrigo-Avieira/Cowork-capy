import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Register.css'; 
import logoImg from '../assets/logoCoworkLightMode.jpeg'; 

function Register() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    telefone: '',
    senha: '',
    tipoPerfil: 'CLIENTE'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await api.post('/usuarios/register', formData);
        alert("Conta criada com sucesso! 🚀");
        navigate('/'); 
    } catch (error) {
        console.error("Erro no cadastro:", error);
        alert("Erro ao criar conta. Verifique os dados.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        {/* Logo no topo, agora sem ser redondo */}
        <img src={logoImg} alt="CoworkCapy" className="auth-logo" />
        
        <h2>Crie sua conta</h2>
        <p className="auth-subtitle">Junte-se ao CoworkCapy</p>

        <form onSubmit={handleSubmit}>
            {/* Campos empilhados, sem a div 'input-row' */}
            <div className="input-group">
                <label>Nome</label>
                <input name="nome" value={formData.nome} onChange={handleChange} required placeholder="Seu primeiro nome" />
            </div>
            <div className="input-group">
                <label>Sobrenome</label>
                <input name="sobrenome" value={formData.sobrenome} onChange={handleChange} required placeholder="Seu sobrenome" />
            </div>

            <div className="input-group">
                <label>Telefone</label>
                <input name="telefone" value={formData.telefone} onChange={handleChange} required placeholder="(XX) 99999-9999" />
            </div>

            <div className="input-group">
                <label>Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="seu@email.com" />
            </div>

            <div className="input-group">
                <label>Senha</label>
                <input name="senha" type="password" value={formData.senha} onChange={handleChange} required placeholder="Mínimo 6 caracteres" />
            </div>

            <div className="input-group">
                <label>Perfil</label>
                <select name="tipoPerfil" value={formData.tipoPerfil} onChange={handleChange}>
                    <option value="CLIENTE">Quero Alugar (Cliente)</option>
                    <option value="ANFITRIAO">Quero Anunciar (Proprietário)</option>
                </select>
            </div>

            <button type="submit" className="btn-primary">Criar Conta</button>
        </form>

        <div className="auth-footer">
            <p>Já tem conta? <span onClick={() => navigate('/')}>Entrar</span></p>
        </div>
      </div>
    </div>
  );
}

export default Register;