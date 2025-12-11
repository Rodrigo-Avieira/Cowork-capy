import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import api from '../services/api';
import './Booking.css';

const getRandomImage = (id) => `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=200&q=60&random=${id}`;

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [espaco, setEspaco] = useState(null);
  
  // Novos Estados
  const [dataReserva, setDataReserva] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFim, setHoraFim] = useState('');
  
  // Estados Calculados
  const [totalHoras, setTotalHoras] = useState(0);
  const [valorTotal, setValorTotal] = useState(0);

  useEffect(() => {
    api.get('/espacos').then(res => {
        const found = res.data.find(e => e.id == id);
        setEspaco(found);
    });
  }, [id]);

  // Efeito Mágico: Recalcula o preço sempre que os horários mudam
  useEffect(() => {
    if (horaInicio && horaFim && espaco) {
        // Cria datas falsas apenas para calcular a diferença de tempo
        const inicio = new Date(`2000-01-01T${horaInicio}`);
        const fim = new Date(`2000-01-01T${horaFim}`);
        
        // Diferença em milissegundos
        let diff = fim - inicio;
        
        // Converte para horas (milissegundos -> segundos -> minutos -> horas)
        let horas = diff / 1000 / 60 / 60;

        if (horas > 0) {
            setTotalHoras(horas);
            setValorTotal(horas * espaco.precoPorHora);
        } else {
            setTotalHoras(0);
            setValorTotal(0);
        }
    }
  }, [horaInicio, horaFim, espaco]);

  const handleReserva = () => {
    // Validações continuam iguais
    if (!dataReserva || !horaInicio || !horaFim) {
        alert("Preencha todos os campos!");
        return;
    }
    
    if (totalHoras <= 0) {
        alert("A hora de saída deve ser depois da entrada!");
        return;
    }

    // AQUI MUDOU: Em vez de salvar, preparamos os dados
    const userString = localStorage.getItem('user');
    const usuarioLogado = JSON.parse(userString);

    if (!usuarioLogado) {
        alert("Você precisa estar logado para reservar!");
        navigate('/'); // Manda pro login se não tiver usuário
        return;
    }

    const dadosParaReserva = {
        locatarioId: usuarioLogado.id, // <--- Usando o ID real.
        espacoId: parseInt(id),
        dataReserva: dataReserva,
        horaInicio: horaInicio + ":00",
        horaFim: horaFim + ":00"
    };

    // E mandamos para a tela de Pagamento
    navigate('/payment', { 
        state: { 
            reservaData: dadosParaReserva, 
            totalValue: valorTotal + 2, 
            espaco: espaco 
        } 
    });
  };

  if (!espaco) return <div>Carregando...</div>;

  return (
    <div className="booking-container">
      <div className="header-simple">
        <ChevronLeft size={24} onClick={() => navigate(-1)} style={{cursor: 'pointer'}} />
        <h1>Finalizar Reserva</h1>
      </div>

      <div className="summary-card">
        <div className="item-row">
            <img src={getRandomImage(espaco.id)} className="mini-thumb" alt="" />
            <div className="item-info">
                <h3>{espaco.nome}</h3>
                <p>Capacidade: {espaco.capacidadeMaxima} pessoas</p>
                <span className="price-total">R$ {espaco.precoPorHora}/h</span>
            </div>
        </div>

        <div className="date-section">
            <label>Data da Reserva</label>
            <input 
                type="date" 
                className="date-input"
                value={dataReserva}
                onChange={e => setDataReserva(e.target.value)}
            />

            <div style={{display: 'flex', gap: '15px'}}>
                <div style={{flex: 1}}>
                    <label>Hora Entrada</label>
                    <input 
                        type="time" 
                        className="date-input"
                        value={horaInicio}
                        onChange={e => setHoraInicio(e.target.value)}
                    />
                </div>
                <div style={{flex: 1}}>
                    <label>Hora Saída</label>
                    <input 
                        type="time" 
                        className="date-input"
                        value={horaFim}
                        onChange={e => setHoraFim(e.target.value)}
                    />
                </div>
            </div>
        </div>
      </div>

      <div className="summary-card">
        <div className="cost-row">
            <span>Duração</span>
            <span>{totalHoras > 0 ? totalHoras.toFixed(1) : 0} horas</span>
        </div>
        <div className="cost-row">
            <span>Subtotal</span>
            <span>R$ {valorTotal.toFixed(2)}</span>
        </div>
        <div className="cost-row">
            <span>Taxa de Serviço</span>
            <span>R$ 2,00</span>
        </div>
        <div className="cost-row total">
            <span>Total</span>
            {/* Soma a taxa fixa de 2 reais */}
            <span>R$ {(valorTotal + 2).toFixed(2)}</span>
        </div>
      </div>

      <div className="fixed-footer">
        <button className="btn-rent" onClick={handleReserva}>
            Confirmar e Pagar
        </button>
      </div>
    </div>
  );
}

export default Booking;