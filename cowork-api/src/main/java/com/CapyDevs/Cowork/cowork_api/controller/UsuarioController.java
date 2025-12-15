package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.UsuarioRequest;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository;
import com.CapyDevs.Cowork.cowork_api.repository.EspacoRepository; // Importante
import com.CapyDevs.Cowork.cowork_api.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;
    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private EspacoRepository espacoRepository; // Precisamos disso para achar o espaço

    // ... (Seus métodos de criar e listar usuários continuam iguais aqui) ...

    @PostMapping("/login")
    public ResponseEntity<Usuario> login(@RequestBody UsuarioRequest request) {
        Optional<Usuario> usuario = usuarioRepository.findByEmailAndSenhaHash(request.getEmail(), request.getSenha());
        return usuario.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.status(401).build());
    }

    // --- FAVORITOS ---

    @PostMapping("/{usuarioId}/favoritos/{espacoId}")
    public ResponseEntity<Void> adicionarFavorito(@PathVariable Long usuarioId, @PathVariable Long espacoId) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findById(usuarioId);
        Optional<Espaco> espacoOpt = espacoRepository.findById(espacoId);

        if (usuarioOpt.isPresent() && espacoOpt.isPresent()) {
            Usuario usuario = usuarioOpt.get();
            usuario.getFavoritos().add(espacoOpt.get());
            usuarioRepository.save(usuario);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    //--- metodo de remover ---
    @DeleteMapping("/{usuarioId}/favoritos/{espacoId}")
    public ResponseEntity<Void> removerFavorito(@PathVariable Long usuarioId, @PathVariable Long espacoId) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findById(usuarioId);
        Optional<Espaco> espacoOpt = espacoRepository.findById(espacoId);

        if (usuarioOpt.isPresent() && espacoOpt.isPresent()) {
            Usuario usuario = usuarioOpt.get();
            usuario.getFavoritos().remove(espacoOpt.get());
            usuarioRepository.save(usuario);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{usuarioId}/favoritos")
    public ResponseEntity<Set<Espaco>> listarFavoritos(@PathVariable Long usuarioId) {
        Optional<Usuario> usuario = usuarioRepository.findById(usuarioId);
        return usuario.map(value -> ResponseEntity.ok(value.getFavoritos()))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
