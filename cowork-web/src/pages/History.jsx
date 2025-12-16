import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CalendarCheck } from 'lucide-react'; // Ícone diferente pra diferenciar
import api from '../services/api';
import Navbar from '../components/Navbar';
import './MyReservations.css'; // Reusando o CSS de reservas pra não ter trabalho extra

function History() {
  const navigate = useNavigate();
  const [historico, setHistorico] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.id) {
        api.get(`/reservas/locatario/${user.id}`)
           .then(res => {
               const todas = res.data;
               const hoje = new Date().toISOString().split('T')[0]; // Pega data de hoje (YYYY-MM-DD)
               
               //Só pega o que for MENOR (antes) que hoje
               const passadas = todas.filter(r => r.dataReserva < hoje);
               
               setHistorico(passadas);
           })
           .catch(err => console.error(err));
    }
  }, [user.id]);

  return (
    <div className="reservations-container">
      <div className="header-simple">
         <ChevronLeft size={24} onClick={() => navigate('/home')} style={{cursor: 'pointer'}} />
         <h1>Histórico de Uso</h1>
      </div>

      {historico.length === 0 ? (
          <div className="empty-state">
              <p>Nenhum histórico encontrado.</p>
          </div>
      ) : (
          <div className="reservations-list">
              {historico.map(reserva => (
                  <div key={reserva.id} className="reserva-card" style={{opacity: 0.7}}> {/* Opacidade pra dar cara de antigo */}
                      <img 
                        src={reserva.espaco.fotoUrl} 
                        alt="Sala" 
                        className="reserva-img"
                      />
                      
                      <div className="reserva-info">
                          <h3>{reserva.espaco.nome}</h3>
                          <div className="info-row">
                             <span>{reserva.dataReserva}</span>
                          </div>
                          <div className="status-badge" style={{background: '#eee', color: '#666'}}>
                              CONCLUÍDO
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      )}
      <Navbar />
    </div>
  );
}

export default History;