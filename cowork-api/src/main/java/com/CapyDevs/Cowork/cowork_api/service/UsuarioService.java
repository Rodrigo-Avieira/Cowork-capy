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
        usuario.setSobrenome(request.getSobrenome());
        usuario.setTelefone(request.getTelefone());


        usuario.setSenha(request.getSenha());
        // ----------------------------

        return usuarioRepository.save(usuario);
    }

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    // Método para ATUALIZAR dados
    public Usuario atualizarUsuario(Long id, UsuarioRequest request) {
        Usuario usuarioExistente = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        // Atualiza só o que veio preenchido
        if (request.getNome() != null) usuarioExistente.setNome(request.getNome());
        if (request.getEmail() != null) usuarioExistente.setEmail(request.getEmail());

        // Novos campos (Lombok cria os getters automaticamente se a classe Usuario estiver com @Data)
        if (request.getSobrenome() != null) usuarioExistente.setSobrenome(request.getSobrenome());
        if (request.getTelefone() != null) usuarioExistente.setTelefone(request.getTelefone());

        // Se mandou senha nova, troca. Se não, mantém a antiga.
        if (request.getSenha() != null && !request.getSenha().isEmpty()) {
            usuarioExistente.setSenha(request.getSenha());
        }

        return usuarioRepository.save(usuarioExistente);
    }
}
