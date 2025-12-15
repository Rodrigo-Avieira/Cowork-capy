package com.CapyDevs.Cowork.cowork_api.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "pagamentos")
public class Pagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_pagamento")
    private Long id;

    @Column(name = "metodo_pagamento", length = 50)
    private String metodoPagamento;

    @Column(name = "valor_pago")
    private Double valorPago;

    @Column(name = "data_pagamento")
    private LocalDate dataPagamento = LocalDate.now();

    @Column(name = "status_pagamento", length = 20)
    private String statusPagamento;

    @OneToOne
    @JoinColumn(name = "id_reserva")
    private Reserva reserva;
}
