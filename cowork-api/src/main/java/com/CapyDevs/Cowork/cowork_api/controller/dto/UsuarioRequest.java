package com.CapyDevs.Cowork.cowork_api.controller.dto;

import lombok.Data;

@Data
public class UsuarioRequest {
    private String nome;
    private String email;
    private String senha;       // O usuário envia a senha "crua"
    private String sobrenome;
    private String telefone;
    private String tipoPerfil;  // Ex: "PROPRIETARIO" ou "LOCATARIO"
}