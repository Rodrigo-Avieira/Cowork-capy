package com.CapyDevs.Cowork.cowork_api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "usuarios")
@Data // Anotação do Lombok para getters, setters, toString, equals e hashCode
@NoArgsConstructor // Construtor sem argumentos (obrigatório para JPA)
@AllArgsConstructor // Construtor com todos os argumentos
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nome;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(nullable = false)
    private String senhaHash; // Armazenaremos a senha criptografada

    @Column(nullable = false, length = 50)
    private String tipoPerfil; // Ex: "LOCATARIO", "PROPRIETARIO"

    // Outros campos como 'telefone', 'dataCadastro', etc., podem ser adicionados depois.
}
