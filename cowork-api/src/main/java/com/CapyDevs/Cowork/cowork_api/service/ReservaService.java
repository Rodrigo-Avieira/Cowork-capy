package com.CapyDevs.Cowork.cowork_api.service;

import com.CapyDevs.Cowork.cowork_api.controller.dto.ReservaRequest;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.model.Reserva;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.repository.EspacoRepository;
import com.CapyDevs.Cowork.cowork_api.repository.ReservaRepository;
import com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ReservaService {

    @Autowired
    private ReservaRepository reservaRepository;
    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private EspacoRepository espacoRepository;

    public Reserva criarReserva(ReservaRequest request) {
        Usuario locatario = usuarioRepository.findById(request.getLocatarioId())
                .orElseThrow(() -> new RuntimeException("Locatário não encontrado"));

        Espaco espaco = espacoRepository.findById(request.getEspacoId())
                .orElseThrow(() -> new RuntimeException("Espaço não encontrado"));

        Reserva reserva = new Reserva();
        reserva.setLocatario(locatario);
        reserva.setEspaco(espaco);

        reserva.setDataReserva(request.getDataReserva());
        reserva.setHoraInicio(request.getHoraInicio());
        reserva.setHoraFim(request.getHoraFim());

        reserva.setStatus("PENDENTE");

        return reservaRepository.save(reserva);
    }
}