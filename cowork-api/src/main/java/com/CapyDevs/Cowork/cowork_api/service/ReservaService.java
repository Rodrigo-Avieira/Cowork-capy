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

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.Duration; // Importante para o calculo de horas
import java.util.List;

@Service
public class ReservaService {

    @Autowired
    private ReservaRepository reservaRepository;
    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private EspacoRepository espacoRepository;

    public Reserva criarReserva(ReservaRequest request) {
        // 1. Converter Strings para Data/Hora
        LocalDate data = LocalDate.parse(request.getDataReserva());
        LocalTime inicio = LocalTime.parse(request.getHoraInicio());
        LocalTime fim = LocalTime.parse(request.getHoraFim());

        // 2. Buscas no banco
        Usuario cliente = usuarioRepository.findById(request.getLocatarioId())
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

        Espaco sala = espacoRepository.findById(request.getEspacoId())
                .orElseThrow(() -> new RuntimeException("Sala não encontrada"));

        // 3. Calcular preço
        long horas = Duration.between(inicio, fim).toHours();
        if (horas <= 0) horas = 1;
        double valorTotal = sala.getPrecoPorHora() * horas;

        // 4. Salvar
        Reserva reserva = new Reserva();
        reserva.setLocatario(cliente);
        reserva.setEspaco(sala);
        reserva.setDataReserva(data);
        reserva.setHoraInicio(inicio);
        reserva.setHoraFim(fim);
        reserva.setStatus("CONFIRMADA");
        reserva.setValorTotal(valorTotal);

        return reservaRepository.save(reserva);


    }
    public List<Reserva> listarReservasPorUsuario(Long usuarioId) {
        return reservaRepository.findByLocatarioId(usuarioId);
    }
}