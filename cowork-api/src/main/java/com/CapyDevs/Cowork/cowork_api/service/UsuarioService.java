package com.CapyDevs.Cowork.cowork_api.service;

import com.CapyDevs.Cowork.cowork_api.controller.dto.UsuarioRequest;
import com.CapyDevs.Cowork.cowork_api.model.Usuario;
import com.CapyDevs.Cowork.cowork_api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario cadastrarUsuario(UsuarioRequest request) {
        Usuario usuario = new Usuario();

        // Mapeando dados do DTO para a Entidade
        usuario.setNome(request.getNome());
        usuario.setEmail(request.getEmail());
        usuario.setTipoPerfil(request.getTipoPerfil());

        // --- A CORREÇÃO ESTÁ AQUI ---
        // Antes estava .setSenhaHash(), mas o correto é .setSenha()
        usuario.setSenha(request.getSenha());
        // ----------------------------

        return usuarioRepository.save(usuario);
    }

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }
}
