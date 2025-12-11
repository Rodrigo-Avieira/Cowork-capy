package com.CapyDevs.Cowork.cowork_api.controller.dto;

import lombok.Data;

@Data // Gera Getters e Setters automáticos
public class EspacoRequest {
    private String nome;
    private String fotoUrl;
    private String descricao;
    private String endereco;
    private Double precoPorHora;
    private Integer capacidadeMaxima;
    private Long proprietarioId; // Recebemos apenas o ID do dono
}
