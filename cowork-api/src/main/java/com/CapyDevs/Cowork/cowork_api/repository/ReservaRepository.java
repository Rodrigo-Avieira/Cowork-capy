package com.CapyDevs.Cowork.cowork_api.repository;

import com.CapyDevs.Cowork.cowork_api.model.Reserva;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReservaRepository extends JpaRepository<Reserva, Long> {
    // Buscar todas as reservas de um locatário específico
    List<Reserva> findByLocatarioId(Long locatarioId);
}