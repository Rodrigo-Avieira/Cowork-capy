package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.UsuarioRequest;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository;
import com.CapyDevs.Cowork.cowork_api.repository.EspacoRepository;
import com.CapyDevs.Cowork.cowork_api.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private EspacoRepository espacoRepository;

    // --- MÉTODOS ORIGINAIS (MANTIDOS PARA NÃO QUEBRAR O LOGIN) ---

    @PostMapping("/register")
    public ResponseEntity<Usuario> cadastrar(@RequestBody UsuarioRequest request) {
        Usuario novoUsuario = usuarioService.cadastrarUsuario(request);
        return ResponseEntity.ok(novoUsuario);
    }

    @PostMapping("/login")
    public ResponseEntity<Usuario> login(@RequestBody UsuarioRequest request) {
        // Mantive sua lógica original de buscar direto no repositório
        Optional<Usuario> usuario = usuarioRepository.findByEmailAndSenha(request.getEmail(), request.getSenha());

        return usuario.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(401).build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Usuario> atualizar(@PathVariable Long id, @RequestBody UsuarioRequest request) {
        Usuario usuarioAtualizado = usuarioService.atualizarUsuario(id, request);
        return ResponseEntity.ok(usuarioAtualizado);
    }

    @GetMapping
    public List<Usuario> listarTodos() {
        return usuarioService.listarTodos();
    }

    // --- FAVORITOS (REFATORADO E SEGURO) ---

    @PostMapping("/{id}/favoritos/{espacoId}")
    @Transactional
    public ResponseEntity<Void> adicionarFavorito(@PathVariable Long id, @PathVariable Long espacoId) {
        // 1. Verifica se Usuário existe
        Optional<Usuario> usuarioOpt = usuarioRepository.findById(id);
        if (usuarioOpt.isEmpty()) return ResponseEntity.notFound().build();

        // 2. Verifica se Espaço existe (EVITA O ERRO 500 NA TELA)
        Optional<Espaco> espacoOpt = espacoRepository.findById(espacoId);
        if (espacoOpt.isEmpty()) return ResponseEntity.notFound().build();

        Usuario usuario = usuarioOpt.get();
        Espaco espaco = espacoOpt.get();

        // 3. Adiciona e Salva
        usuario.getFavoritos().add(espaco);
        usuarioRepository.save(usuario);

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}/favoritos/{espacoId}")
    @Transactional
    public ResponseEntity<Void> removerFavorito(@PathVariable Long id, @PathVariable Long espacoId) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario não encontrado"));

        // Remove da lista se o ID bater
        usuario.getFavoritos().removeIf(e -> e.getId().equals(espacoId));
        usuarioRepository.save(usuario);

        return ResponseEntity.noContent().build();
    }

    // GET FAVORITOS (Retorna Set para evitar erro de tipo)
    @GetMapping("/{id}/favoritos")
    public ResponseEntity<Set<Espaco>> listarFavoritos(@PathVariable Long id) {
        return usuarioRepository.findById(id)
                .map(usuario -> ResponseEntity.ok(usuario.getFavoritos()))
                .orElse(ResponseEntity.notFound().build());
    }
}