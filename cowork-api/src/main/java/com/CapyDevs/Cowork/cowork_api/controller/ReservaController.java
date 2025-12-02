package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.ReservaRequest;
import com.CapyDevs.Cowork.cowork_api.model.Reserva;
import com.CapyDevs.Cowork.cowork_api.service.ReservaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reservas")
public class ReservaController {

    @Autowired
    private ReservaService reservaService;

    @PostMapping
    public ResponseEntity<Reserva> reservar(@RequestBody ReservaRequest request) {
        Reserva novaReserva = reservaService.criarReserva(request);
        return ResponseEntity.ok(novaReserva);
    }
}