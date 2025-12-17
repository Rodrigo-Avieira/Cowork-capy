package com.CapyDevs.Cowork.cowork_api.repository;

import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    // O Java procura pela variável 'email' e 'senha' na classe Usuario
    Optional<Usuario> findByEmailAndSenha(String email, String senha);
}