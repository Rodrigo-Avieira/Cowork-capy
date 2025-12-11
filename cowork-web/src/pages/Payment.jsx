import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle } from 'lucide-react'; // Instale lucide se precisar ou use texto
import api from '../services/api';
import './Payment.css';

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Recebe os dados que vieram da tela de Booking
  const { reservaData, totalValue, espaco } = location.state || {};
  
  const [selectedCard, setSelectedCard] = useState('visa');

  const handleConfirmarPagamento = async () => {
    try {
        // Agora sim chamamos a API para criar a reserva
        await api.post('/reservas', reservaData);
        
        // Se der certo, vai para a tela de Sucesso
        navigate('/success', { state: { espaco, totalValue, reservaData } });
    } catch (error) {
        console.error(error);
        alert("Erro ao processar pagamento.");
    }
  };

  return (
    <div className="payment-container">
      <div className="header-simple">
        <ChevronLeft size={24} onClick={() => navigate(-1)} />
        <h1>Pagamento</h1>
      </div>

      {/* Steps Visual */}
      <div className="steps-container">
        <div className="step">
            <div className="step-circle">1</div>
            <span className="step-label">Dados</span>
        </div>
        <div className="step active">
            <div className="step-circle">2</div>
            <span className="step-label">Pagamento</span>
        </div>
        <div className="step">
            <div className="step-circle">3</div>
            <span className="step-label">Comprovante</span>
        </div>
      </div>

      <h3>Escolha o método</h3>

      {/* Lista de Cartões (Mock) */}
      <div 
        className={`payment-method-card ${selectedCard === 'visa' ? 'selected' : ''}`}
        onClick={() => setSelectedCard('visa')}
      >
        <div className="card-brand">
            <span>💳</span> {/* Pode usar img aqui */}
            <span>Visa final 4242</span>
        </div>
        {selectedCard === 'visa' && <CheckCircle size={20} color="green" />}
      </div>

      <div 
        className={`payment-method-card ${selectedCard === 'master' ? 'selected' : ''}`}
        onClick={() => setSelectedCard('master')}
      >
        <div className="card-brand">
            <span>💳</span>
            <span>Mastercard final 8899</span>
        </div>
        {selectedCard === 'master' && <CheckCircle size={20} color="green" />}
      </div>

      <div className="fixed-footer">
        <button className="btn-rent" onClick={handleConfirmarPagamento}>
            Pagar R$ {totalValue?.toFixed(2)}
        </button>
      </div>
    </div>
  );
}

export default Payment;