package com.CapyDevs.Cowork.cowork_api.service;

import com.CapyDevs.Cowork.cowork_api.controller.dto.EspacoRequest;
import com.CapyDevs.Cowork.cowork_api.model.Espaco;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.repository.EspacoRepository;
import com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EspacoService {

    @Autowired
    private EspacoRepository espacoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Espaco criarEspaco(EspacoRequest request) {
        // 1. Buscar o proprietário pelo ID
        Usuario proprietario = usuarioRepository.findById(request.getProprietarioId())
                .orElseThrow(() -> new RuntimeException("Proprietário não encontrado!"));

        // 2. Converter o DTO para a Entidade
        Espaco espaco = new Espaco();
        espaco.setNome(request.getNome());
        espaco.setFotoUrl(request.getFotoUrl());
        espaco.setDescricao(request.getDescricao());
        espaco.setEndereco(request.getEndereco());
        espaco.setPrecoPorHora(request.getPrecoPorHora());
        espaco.setCapacidadeMaxima(request.getCapacidadeMaxima());
        espaco.setProprietario(proprietario);

        // 3. Salvar no Banco
        return espacoRepository.save(espaco);
    }

    public List<Espaco> listarTodos() {
        return espacoRepository.findAll();
    }
}
