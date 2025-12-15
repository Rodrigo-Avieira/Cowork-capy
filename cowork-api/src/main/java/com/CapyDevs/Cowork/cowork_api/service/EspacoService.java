package com.CapyDevs.Cowork.cowork_api.service;

import com.CapyDevs.Cowork.cowork_api.controller.dto.EspacoRequest;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.model.Usuario; // Importante
import com.CapyDevs.Cowork.cowork_api.repository.EspacoRepository;
import com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository; // Importante
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EspacoService {

    @Autowired
    private EspacoRepository espacoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository; // Precisamos disso para achar o dono

    public Espaco criarEspaco(EspacoRequest request) {
        Espaco espaco = new Espaco();
        espaco.setNome(request.getNome());
        espaco.setDescricao(request.getDescricao());
        espaco.setPrecoPorHora(request.getPrecoPorHora());
        espaco.setEndereco(request.getEndereco()); // O Model converte para 'localizacao' no banco
        espaco.setCapacidade(request.getCapacidade());
        espaco.setFotoUrl(request.getFotoUrl());
        espaco.setStatusSala("DISPONIVEL"); // Valor padrão

        // Buscamos o usuário pelo ID que veio do front
        if (request.getProprietarioId() != null) {
            Usuario dono = usuarioRepository.findById(request.getProprietarioId())
                    .orElseThrow(() -> new RuntimeException("Usuário proprietário não encontrado!"));

            // Salvamos o OBJETO, não só o ID
            espaco.setProprietario(dono);
        }
        // -------------------------

        return espacoRepository.save(espaco);
    }

    public List<Espaco> listarTodos() {
        return espacoRepository.findAll();
    }
}
