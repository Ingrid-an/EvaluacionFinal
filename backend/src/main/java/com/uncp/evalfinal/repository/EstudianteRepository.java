package com.uncp.evalfinal.repository;

import com.uncp.evalfinal.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    // Existe algun estudiante con este DNI? (usado al crear)
    boolean existsByDni(String dni);

    // Existe OTRO estudiante (distinto de este id) con este DNI? (usado al actualizar)
    boolean existsByDniAndIdNot(String dni, Long id);
}
