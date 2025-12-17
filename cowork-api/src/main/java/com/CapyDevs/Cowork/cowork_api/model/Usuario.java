package com.CapyDevs.Cowork.cowork_api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.Set;
import java.util.HashSet;

@Entity
@Table(name = "usuarios")
@Data // Anotação do Lombok para getters, setters, toString, equals e hashCode
@NoArgsConstructor // Construtor sem argumentos (obrigatório para JPA)
@AllArgsConstructor // Construtor com todos os argumentos
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_usuario") // Mapeia 'id' do Java para 'id_usuario' do banco
    private Long id;

    @Column(nullable = false, length = 50)
    private String nome;

    // --- NOVOS CAMPOS (Do DER) ---
    @Column(length = 50)
    private String sobrenome;

    @Column(length = 20)
    private String telefone;

    @Column(name = "data_cadastro")
    private LocalDate dataCadastro = LocalDate.now();

    // Juntamos Anfitrião e Cliente na mesma tabela (Estratégia Single Table)
    @Column(name = "conta_bancaria", length = 20)
    private String contaBancaria;

    @Column(name = "nota_media_cliente")
    private Double notaMediaCliente;
    // -----------------------------

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false, name = "senha_hash", length = 50)
    private String senha;

    private String tipoPerfil; // Mantemos para controle interno


    @ManyToMany
    @JoinTable(
            name = "usuario_favoritos",
            joinColumns = @JoinColumn(name = "usuario_id"),
            inverseJoinColumns = @JoinColumn(name = "espaco_id")
    )
    private Set<Espaco> favoritos = new HashSet<>();

    // Getter e Setter para favoritos
    public Set<Espaco> getFavoritos() { return favoritos; }
    public void setFavoritos(Set<Espaco> favoritos) { this.favoritos = favoritos; }
}
