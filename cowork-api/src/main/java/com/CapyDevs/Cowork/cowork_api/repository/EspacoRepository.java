package com.CapyDevs.Cowork.cowork_api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.CapyDevs.Cowork.cowork_api.model.Espaco;

@Repository
public interface EspacoRepository extends JpaRepository<Espaco, Long> {

    // Método customizado para buscar espaços por nome
    List<Espaco> findByNomeContainingIgnoreCase(String nome);
    
    // Método customizado para buscar espaços que pertençam a um Proprietário (Usuario) específico
    List<Espaco> findByProprietarioId(Long proprietarioId);

}