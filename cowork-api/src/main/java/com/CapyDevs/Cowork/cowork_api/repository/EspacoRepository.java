package com.CapyDevs.Cowork.cowork_api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.CapyDevs.Cowork.cowork_api.model.Espaco;

@Repository
public interface EspacoRepository extends JpaRepository<Espaco, Long> {

    // metodo para buscar espaço por nome
    List<Espaco> findByNomeContainingIgnoreCase(String nome);
    
    //metodo para buscar espaço pelo id do proprietario
    List<Espaco> findByProprietarioId(Long proprietarioId);

}