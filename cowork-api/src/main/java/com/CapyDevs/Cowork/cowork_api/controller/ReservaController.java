package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.ReservaRequest;
import com.CapyDevs.Cowork.cowork_api.model.Reserva;
import com.CapyDevs.Cowork.cowork_api.repository.ReservaRepository;
import com.CapyDevs.Cowork.cowork_api.service.ReservaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.support.SimpleJpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reservas") // <--- Endereço correto
public class ReservaController {

    @Autowired
    private ReservaService reservaService;
    @Autowired
    private ReservaRepository reservaRepository;

    // POST /reservas (Cria a reserva)
    @PostMapping
    public ResponseEntity<Reserva> criarReserva(@RequestBody ReservaRequest request) {
        Reserva novaReserva = reservaService.criarReserva(request);
        return ResponseEntity.ok(novaReserva);
    }

    // GET /reservas/locatario/{id}
    @GetMapping("/locatario/{id}")
    public ResponseEntity<List<Reserva>> listarMinhasReservas(@PathVariable Long id) {
        List<Reserva> reservas = reservaService.listarReservasPorUsuario(id);
        return ResponseEntity.ok(reservas);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelarReserva(@PathVariable Long id) {
        reservaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}