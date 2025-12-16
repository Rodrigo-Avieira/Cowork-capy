import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, ChevronLeft } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import './MyReservation.css'; // Vamos criar o CSS abaixo

function MyReservations() {
  const navigate = useNavigate();
  const [reservas, setReservas] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.id) {
        // Chama o endpoint novo que acabamos de criar
        api.get(`/reservas/locatario/${user.id}`)
           .then(res => setReservas(res.data))
           .catch(err => console.error("Erro ao buscar reservas", err));
    }
  }, [user.id]);

  return (
    <div className="reservations-container">
      <div className="header-simple">
         <ChevronLeft size={24} onClick={() => navigate('/home')} style={{cursor: 'pointer'}} />
         <h1>Minhas Reservas</h1>
      </div>

      {reservas.length === 0 ? (
          <div className="empty-state">
              <p>Você ainda não tem reservas.</p>
              <button onClick={() => navigate('/home')}>Explorar Salas</button>
          </div>
      ) : (
          <div className="reservations-list">
              {reservas.map(reserva => (
                  <div key={reserva.id} className="reserva-card">
                      {/* Foto da Sala (se tiver) */}
                      <img 
                        src={reserva.espaco.fotoUrl || "https://via.placeholder.com/150"} 
                        alt="Sala" 
                        className="reserva-img"
                      />
                      
                      <div className="reserva-info">
                          <h3>{reserva.espaco.nome}</h3>
                          
                          <div className="info-row">
                             <Calendar size={16} color="#666"/>
                             <span>{reserva.dataReserva}</span>
                          </div>

                          <div className="info-row">
                             <Clock size={16} color="#666"/>
                             <span>{reserva.horaInicio} - {reserva.horaFim}</span>
                          </div>
                          
                          <div className="info-row">
                             <MapPin size={16} color="#666"/>
                             <span className="truncate">{reserva.espaco.endereco}</span>
                          </div>

                          <div className="status-badge confirmed">
                              CONFIRMADA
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

export default MyReservations;