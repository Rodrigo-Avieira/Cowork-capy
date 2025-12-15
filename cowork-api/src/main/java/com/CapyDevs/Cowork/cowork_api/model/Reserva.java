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
    @Column(name = "id_reserva")
    private Long id;

    @Column(name = "data_reserva", nullable = false)
    private LocalDate dataReserva;

    @Column(name = "hora_inicio", nullable = false)
    private LocalTime horaInicio;

    @Column(name = "hora_fim", nullable = false)
    private LocalTime horaFim;

    @Column(name = "status_reserva")
    private String status;

    @Column(name = "valor_total")
    private Double valorTotal; // Esse campo não tinha, achei bom add pra mapearmos o total

    @ManyToOne
    @JoinColumn(name = "id_usuario") // Cliente
    private Usuario locatario;

    @ManyToOne
    @JoinColumn(name = "id_sala") // Referencia a tabela Salas
    private Espaco espaco;
}
