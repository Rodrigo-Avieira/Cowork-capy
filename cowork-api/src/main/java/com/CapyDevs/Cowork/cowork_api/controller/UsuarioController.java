package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.UsuarioRequest;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @PostMapping
    public ResponseEntity<Usuario> criar(@RequestBody UsuarioRequest request) {
        Usuario novoUsuario = usuarioService.cadastrarUsuario(request);
        return ResponseEntity.ok(novoUsuario);
    }

    @GetMapping
    public ResponseEntity<List<Usuario>> listar() {
        return ResponseEntity.ok(usuarioService.listarTodos());
    }
}
