import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Importe useNavigate
import api from '../services/api'; // Importe a API
import './Login.css';
import logoImg from '../assets/logoCoworkLightMode.jpeg'; 

function Login() {
  const navigate = useNavigate(); // Hook de navegação
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
        // Bate no Java enviando email e senha
        const response = await api.post('/usuarios/login', {
            email: email,
            senha: senha
        });

        // Se chegou aqui, o login deu certo!
        const usuarioLogado = response.data;
        
        // Salva os dados do usuário no navegador (como um cookie, mas mais simples)
        localStorage.setItem('user', JSON.stringify(usuarioLogado));

        alert(`Bem-vindo de volta, ${usuarioLogado.nome}!`);
        
        // Redireciona para a Home
        navigate('/home');

    } catch (error) {
        console.error(error);
        alert("Email ou senha incorretos!");
    }
  };

  return (
    <div className="container">
      <div className="login-card">
        {/* Área do Logo */}
        <div className="logo-area">
            <img src={logoImg} alt="Logo Cowork" className="logo-image" />
            <p className="subtitle">Sistema de Gerenciamento de salas</p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="input-field"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              className="input-field"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-black">
            Entrar
          </button>
        </form>

        {/* Links do rodapé */}
        <div className="links">
          <a href="#">Esqueceu a senha?</a>
          <div className="register-link">
            Não tem uma conta? <a href="/register" className="link-blue">Registre-se</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;