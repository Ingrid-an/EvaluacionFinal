package com.uncp.evalfinal.repository;

import com.uncp.evalfinal.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
}
