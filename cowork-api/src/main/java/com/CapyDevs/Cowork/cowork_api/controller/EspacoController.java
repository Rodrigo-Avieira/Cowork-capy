package com.CapyDevs.Cowork.cowork_api.controller;

import com.CapyDevs.Cowork.cowork_api.controller.dto.EspacoRequest;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.repository.EspacoRepository; // Importe o Repository
import com.CapyDevs.Cowork.cowork_api.service.EspacoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/espacos")
public class EspacoController {

    @Autowired
    private EspacoService espacoService;

    // Injetamos o repository direto para facilitar o Delete e o GetById
    @Autowired
    private EspacoRepository espacoRepository;

    // POST (Criar)
    @PostMapping
    public ResponseEntity<Espaco> criarEspaco(@RequestBody EspacoRequest request) {
        Espaco novoEspaco = espacoService.criarEspaco(request);
        return ResponseEntity.ok(novoEspaco);
    }

    // GET (Listar Todos)
    @GetMapping
    public List<Espaco> listarTodos() {
        return espacoService.listarTodos();
    }


    // GET (Buscar um só - Detalhes)
    @GetMapping("/{id}")
    public ResponseEntity<Espaco> buscarPorId(@PathVariable Long id) {
        return espacoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE (Apagar sala)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!espacoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        espacoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
