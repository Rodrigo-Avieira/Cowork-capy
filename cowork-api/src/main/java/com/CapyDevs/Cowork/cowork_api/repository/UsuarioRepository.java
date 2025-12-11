package com.CapyDevs.Cowork.cowork_api.repository;

import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    // Método para buscar só por email
    Optional<Usuario> findByEmail(String email);

    // Busca por email E senha (para o login)
    Optional<Usuario> findByEmailAndSenhaHash(String email, String senhaHash);
}
