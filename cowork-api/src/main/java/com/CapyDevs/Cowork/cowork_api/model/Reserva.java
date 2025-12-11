package com.CapyDevs.Cowork.cowork_api.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "reservas")
@Data
public class Reserva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Quem está alugando?
    @ManyToOne
    @JoinColumn(name = "locatario_id", nullable = false)
    private Usuario locatario;

    // Qual espaço está sendo alugado?
    @ManyToOne
    @JoinColumn(name = "espaco_id", nullable = false)
    private Espaco espaco;

    @Column(nullable = false)
    private LocalDate dataReserva; // O dia específico

    @Column(nullable = false)
    private LocalTime horaInicio; // Ex: 14:00

    @Column(nullable = false)
    private LocalTime horaFim;    // Ex: 16:00

    private String status; // Ex: "PENDENTE", "CONFIRMADA", "CANCELADA"
}
