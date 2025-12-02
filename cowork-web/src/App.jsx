import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register'; // Importe a nova tela

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* Adicionando a rota de cadastro */}
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
