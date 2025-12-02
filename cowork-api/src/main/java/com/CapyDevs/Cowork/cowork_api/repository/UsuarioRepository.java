package com.CapyDevs.Cowork.cowork_api.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.CapyDevs.Cowork.cowork_api.model.Usuario;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    // Método customizado que será usado na Autenticação (Fase 2)
    Optional<Usuario> findByEmail(String email);

}
