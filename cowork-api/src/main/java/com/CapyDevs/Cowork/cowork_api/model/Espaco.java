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
@Table(name = "espacos")
@Data
@EqualsAndHashCode(callSuper = false) // Para evitar problemas de recursão com relacionamentos
public class Espaco {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String nome;

    @Column(length = 500) // Tamanho maior para caber links grandes
    private String fotoUrl;

    @Column(columnDefinition = "TEXT") // Permite textos longos
    private String descricao;

    @Column(nullable = false)
    private String endereco;

    @Column(nullable = false)
    private Double precoPorHora; // preco Por Hora

    private Integer capacidadeMaxima;

    // Relacionamento: Muitos espaços pertencem a um Proprietário (Usuario)
    @ManyToOne
    @JoinColumn(name = "proprietario_id", nullable = false) // 'proprietario_id' será a FK
    private Usuario proprietario;
    
    // Campos para localização (úteis para busca por proximidade)
    private Double latitude;
    private Double longitude;

    // A lista de Comodidades, Fotos e Reservas virá em etapas posteriores.
}