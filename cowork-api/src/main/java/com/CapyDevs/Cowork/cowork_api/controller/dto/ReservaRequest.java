package com.CapyDevs.Cowork.cowork_api.controller.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ReservaRequest {
    private Long locatarioId;
    private Long espacoId;
    private LocalDate dataReserva;
    private LocalTime horaInicio;
    private LocalTime horaFim;
}