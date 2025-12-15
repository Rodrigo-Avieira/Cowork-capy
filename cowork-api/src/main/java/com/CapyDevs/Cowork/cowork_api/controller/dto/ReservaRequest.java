package com.CapyDevs.Cowork.cowork_api.controller.dto;

import lombok.Data;

@Data
public class ReservaRequest {
    private Long locatarioId;
    private Long espacoId;
    private String dataReserva;
    private String horaInicio;
    private String horaFim;
}