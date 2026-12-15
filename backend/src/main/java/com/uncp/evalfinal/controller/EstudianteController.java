package com.uncp.evalfinal.controller;

import com.uncp.evalfinal.entity.Estudiante;
import com.uncp.evalfinal.service.EstudianteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")

// Controlador REST que expone el CRUD de estudiantes (GET, POST, PUT, DELETE)
public class EstudianteController {

    @Autowired private EstudianteService service;

    // GET /api/students
    @GetMapping
    public List<Estudiante> listar() { return service.listar(); }

    // GET /api/students/total - total de estudiantes registrados
    @GetMapping("/total")
    public java.util.Map<String, Long> total() {
        return java.util.Map.of("total", (long) service.listar().size());
    }

    // GET /api/students/{id}
    @GetMapping("/{id}")
    public Estudiante obtener(@PathVariable Long id) { return service.obtener(id); }

    // POST /api/students
    @PostMapping
    public ResponseEntity<Estudiante> crear(@Valid @RequestBody Estudiante e) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(e));
    }

    // PUT /api/students/{id}
    @PutMapping("/{id}")
    public Estudiante actualizar(@PathVariable Long id, @Valid @RequestBody Estudiante e) {
        return service.actualizar(id, e);
    }

    // DELETE /api/students/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
