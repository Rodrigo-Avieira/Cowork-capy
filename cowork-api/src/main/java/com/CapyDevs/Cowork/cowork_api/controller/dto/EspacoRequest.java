package com.CapyDevs.Cowork.cowork_api.controller.dto;

import lombok.Data;

@Data
public class EspacoRequest {
    private String nome;
    private String descricao;
    private String endereco;
    private Double precoPorHora;
    private Integer capacidade;
    private String fotoUrl;
    private Long proprietarioId;
}