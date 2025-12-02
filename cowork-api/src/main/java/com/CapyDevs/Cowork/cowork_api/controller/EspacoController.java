package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.EspacoRequest;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.service.EspacoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/espacos") // Prefixo da URL
public class EspacoController {

    @Autowired
    private EspacoService espacoService;

    @PostMapping
    public ResponseEntity<Espaco> criar(@RequestBody EspacoRequest request) {
        Espaco novoEspaco = espacoService.criarEspaco(request);
        return ResponseEntity.ok(novoEspaco);
    }

    @GetMapping
    public ResponseEntity<List<Espaco>> listar() {
        return ResponseEntity.ok(espacoService.listarTodos());
    }
}
