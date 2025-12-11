import { useLocation, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import './Success.css';

function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const { espaco, totalValue, reservaData } = location.state || {};

  return (
    <div className="success-container">
      <div className="success-icon">
        <Check size={40} color="#2ecc71" strokeWidth={3} />
      </div>
      
      <h1>Pagamento aprovado!</h1>
      <p style={{color: '#666'}}>Sua reserva foi confirmada com sucesso.</p>

      {espaco && (
        <div className="receipt-card">
            <div className="item-row">
                 {/* Miniatura do espaço */}
                 <div style={{flex: 1}}>
                    <strong>{espaco.nome}</strong>
                    <p style={{fontSize: '0.9rem', color: '#666'}}>{espaco.endereco}</p>
                 </div>
                 <strong style={{fontSize: '1.2rem'}}>R$ {totalValue?.toFixed(0)}</strong>
            </div>
            <hr style={{border: '0', borderTop: '1px solid #eee', margin: '15px 0'}}/>
            <p><strong>Data:</strong> {reservaData?.dataReserva}</p>
            <p><strong>Horário:</strong> {reservaData?.horaInicio} - {reservaData?.horaFim}</p>
        </div>
      )}

      <button 
        className="btn-black" 
        style={{marginTop: '40px'}} 
        onClick={() => navigate('/home')}
      >
        Voltar para o Início
      </button>
    </div>
  );
}

export default Success;