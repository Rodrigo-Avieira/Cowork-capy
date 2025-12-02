import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Para navegar entre telas
import api from '../services/api'; // A nossa conexão com o Java
import './Login.css'; // Vamos reaproveitar o CSS do Login 
import logoImg from '../assets/logoCoworkLightMode.jpeg';

function Register() {
  const navigate = useNavigate();

  // Estados para guardar o que o usuário digita
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    tipoPerfil: 'LOCATARIO' // Valor padrão
  });

  // Atualiza o estado quando o usuário digita
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  // Envia os dados para o Java
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Chamada para o Backend (POST /api/usuarios)
      const response = await api.post('/usuarios', {
        nome: formData.nome,
        email: formData.email,
        senha: formData.senha, // Enviando a senha
        tipoPerfil: formData.tipoPerfil
      });

      alert('Usuário criado com sucesso! ID: ' + response.data.id);
      navigate('/'); // Manda o usuário de volta para o Login
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert('Erro ao criar conta. Verifique o console.');
    }
  };

  return (
    <div className="container">
      <div className="login-card">
        {/* Cabeçalho igual ao Login */}
        <div className="logo-area">
          <img src={logoImg} alt="Logo Cowork" className="logo-image" />
          <p className="subtitle">Crie sua conta gratuita</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nome">Nome Completo</label>
            <input
              type="text"
              id="nome"
              className="input-field"
              placeholder="Ex: Rodrigo Dev"
              value={formData.nome}
              onChange={handleChange}
              required
            />
          </div>

          {/* CPF  */}
          <div className="form-group">
            <label htmlFor="cpf">CPF</label>
            <input
              type="text"
              id="cpf"
              className="input-field"
              placeholder="000.000.000-00"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="input-field"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              className="input-field"
              placeholder="Crie uma senha segura"
              value={formData.senha}
              onChange={handleChange}
              required
            />
          </div>

          {/* Campo Extra: Perfil */}
          <div className="form-group">
            <label htmlFor="tipoPerfil">Você quer:</label>
            <select 
              id="tipoPerfil" 
              className="input-field" 
              value={formData.tipoPerfil}
              onChange={handleChange}
            >
              <option value="LOCATARIO">Alugar Salas (Sou Cliente)</option>
              <option value="PROPRIETARIO">Anunciar Salas (Sou Dono)</option>
            </select>
          </div>

          <button type="submit" className="btn-black">
            Registre-se
          </button>
        </form>

        <div className="links">
          <div className="register-link">
            Já tem uma conta? <Link to="/" className="link-blue">Conecte-se</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;