import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle, CreditCard, QrCode, FileText } from 'lucide-react'; 
import api from '../services/api';
import './Payment.css';

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Recebe os dados da tela anterior
  const { reservaData, totalValue, espaco } = location.state || {};
  
  // Estado para controlar qual método está selecionado
  const [selectedMethod, setSelectedMethod] = useState('credit_card'); // 'credit_card', 'pix', 'boleto'

  const handleConfirmarPagamento = async () => {
    try {
        // Envia a reserva para o Java
        await api.post('/reservas', reservaData);
        
        // Vai para a tela de Sucesso
        navigate('/success', { state: { espaco, totalValue, reservaData } });
    } catch (error) {
        console.error(error);
        alert("Erro ao processar pagamento. Tente novamente.");
    }
  };

  // Texto dinâmico do botão
  const getButtonText = () => {
      if (selectedMethod === 'pix') return `Gerar Código Pix (R$ ${(totalValue * 0.95).toFixed(2)})`;
      if (selectedMethod === 'boleto') return `Gerar Boleto (R$ ${totalValue?.toFixed(2)})`;
      return `Pagar R$ ${totalValue?.toFixed(2)}`;
  }

  return (
    <div className="payment-container">
      <div className="header-simple">
        <ChevronLeft size={24} onClick={() => navigate(-1)} style={{cursor: 'pointer'}} />
        <h1>Pagamento</h1>
      </div>

      <div className="steps-container">
        <div className="step"><div className="step-circle">1</div><span className="step-label">Dados</span></div>
        <div className="step active"><div className="step-circle">2</div><span className="step-label">Pagamento</span></div>
        <div className="step"><div className="step-circle">3</div><span className="step-label">Fim</span></div>
      </div>

      <h3 style={{marginBottom: '15px'}}>Escolha o método</h3>

      {/* Opção: Cartão de Crédito */}
      <div 
        className={`payment-method-card ${selectedMethod === 'credit_card' ? 'selected' : ''}`}
        onClick={() => setSelectedMethod('credit_card')}
      >
        <div className="card-brand">
            <CreditCard size={24} color="#000"/>
            <div>
                <span style={{display: 'block', fontWeight: '600'}}>Cartão de Crédito</span>
                <span style={{fontSize: '0.8rem', color: '#666'}}>Visa final 4242</span>
            </div>
        </div>
        {selectedMethod === 'credit_card' && <CheckCircle size={20} color="green" />}
      </div>

      {/* Opção: PIX */}
      <div 
        className={`payment-method-card ${selectedMethod === 'pix' ? 'selected' : ''}`}
        onClick={() => setSelectedMethod('pix')}
      >
        <div className="card-brand">
            <QrCode size={24} color="#000"/>
            <div>
                <span style={{display: 'block', fontWeight: '600'}}>Pix (Instantâneo)</span>
                <span style={{fontSize: '0.8rem', color: '#2ecc71', fontWeight: 'bold'}}>5% de desconto</span>
            </div>
        </div>
        {selectedMethod === 'pix' && <CheckCircle size={20} color="green" />}
      </div>

      {/* Opção: Boleto */}
      <div 
        className={`payment-method-card ${selectedMethod === 'boleto' ? 'selected' : ''}`}
        onClick={() => setSelectedMethod('boleto')}
      >
        <div className="card-brand">
            <FileText size={24} color="#000"/>
            <div>
                <span style={{display: 'block', fontWeight: '600'}}>Boleto Bancário</span>
                <span style={{fontSize: '0.8rem', color: '#666'}}>Vencimento em 3 dias</span>
            </div>
        </div>
        {selectedMethod === 'boleto' && <CheckCircle size={20} color="green" />}
      </div>

      <div className="fixed-footer">
        <button className="btn-rent" onClick={handleConfirmarPagamento}>
            {getButtonText()}
        </button>
      </div>
    </div>
  );
}

export default Payment;