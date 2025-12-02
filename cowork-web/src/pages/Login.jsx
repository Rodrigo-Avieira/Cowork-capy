import { useState } from 'react';
import './Login.css'; // Importando o estilo que criamos
import logoImg from '../assets/logoCoworkLightMode.jpeg';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Tentando logar com:", email, senha);
    alert("Botão clicado! (Ainda vamos conectar no Backend)");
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