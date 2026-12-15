package com.uncp.evalfinal.service;

import com.uncp.evalfinal.entity.Estudiante;
import com.uncp.evalfinal.exception.DniDuplicadoException;
import com.uncp.evalfinal.repository.EstudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EstudianteService {

    @Autowired private EstudianteRepository repo;

    public List<Estudiante> listar() { return repo.findAll(); }

    public Estudiante obtener(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Estudiante no encontrado con id " + id));
    }

    public Estudiante crear(Estudiante e) {
        // Regla de negocio: no permitir DNI duplicado
        if (repo.existsByDni(e.getDni())) {
            throw new DniDuplicadoException(e.getDni());
        }
        return repo.save(e);
    }

    public Estudiante actualizar(Long id, Estudiante datos) {
        Estudiante e = obtener(id);
        // Misma regla al editar: el DNI no puede pertenecer a otro estudiante.
        // Se excluye el propio id para poder guardar sin cambiar el DNI.
        if (repo.existsByDniAndIdNot(datos.getDni(), id)) {
            throw new DniDuplicadoException(datos.getDni());
        }
        e.setCodigo(datos.getCodigo());
        e.setDni(datos.getDni());
        e.setNombres(datos.getNombres());
        e.setApellidos(datos.getApellidos());
        e.setCorreo(datos.getCorreo());
        e.setCarrera(datos.getCarrera());
        return repo.save(e);
    }

    public void eliminar(Long id) {
        Estudiante e = obtener(id);
        repo.delete(e);
    }
}
