package com.CapyDevs.Cowork.cowork_api.controller.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class ReservaRequest {
    private Long locatarioId;
    private Long espacoId;
    private LocalDate dataInicio; // Formato YYYY-MM-DD
    private LocalDate dataFim;
}