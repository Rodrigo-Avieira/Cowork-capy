package com.CapyDevs.Cowork.cowork_api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "salas")
@Data
@EqualsAndHashCode(callSuper = false) // Para evitar problemas de recursão com relacionamentos
public class Espaco {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_sala") // <--- No banco será id_sala
    private Long id;

    @Column(name = "nome_sala", nullable = false) // <--- No banco será nome_sala
    private String nome;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    @Column(name = "preco_hora", nullable = false) // <--- No banco será preco_hora
    private Double precoPorHora;

    @Column(name = "localizacao", length = 100)
    private String endereco; // No Java chama endereco, no banco localizacao

    @Column(name = "status_sala")
    private String statusSala;

    @Column(nullable = false)
    private Integer capacidade;

    @Column(length = 500)
    private String fotoUrl;

    @ManyToOne
    @JoinColumn(name = "id_anfitriao") // FK para tabela usuarios
    private Usuario proprietario; // No Java proprietario, no banco id_anfitriao
}