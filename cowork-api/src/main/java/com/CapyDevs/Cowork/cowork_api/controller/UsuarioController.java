package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.UsuarioRequest;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    // Injete o repositório aqui também para facilitar esse login simples
    @Autowired
    private com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository usuarioRepository;

    @PostMapping
    public ResponseEntity<Usuario> criar(@RequestBody UsuarioRequest request) {
        Usuario novoUsuario = usuarioService.cadastrarUsuario(request);
        return ResponseEntity.ok(novoUsuario);
    }

    @GetMapping
    public ResponseEntity<List<Usuario>> listar() {
        return ResponseEntity.ok(usuarioService.listarTodos());
    }
    @PostMapping("/login")
    public ResponseEntity<Usuario> login(@RequestBody UsuarioRequest request) {
        // Busca no banco um usuário que tenha ESSE email E ESSA senha
        Optional<Usuario> usuario = usuarioRepository.findByEmailAndSenhaHash(request.getEmail(), request.getSenha());

        if (usuario.isPresent()) {
            return ResponseEntity.ok(usuario.get()); // Retorna o usuário completo (com ID!)
        } else {
            return ResponseEntity.status(401).build(); // Erro 401 (Não autorizado)
        }
    }
}
