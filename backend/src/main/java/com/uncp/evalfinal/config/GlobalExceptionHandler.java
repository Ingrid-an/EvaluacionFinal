package com.uncp.evalfinal.config;

import com.uncp.evalfinal.exception.DniDuplicadoException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> validaciones(MethodArgumentNotValidException ex) {
        Map<String, String> errores = new HashMap<>();
        for (FieldError e : ex.getBindingResult().getFieldErrors()) {
            errores.put(e.getField(), e.getDefaultMessage());
        }
        return ResponseEntity.badRequest().body(errores);
    }

    // DNI duplicado -> 409 Conflict (mas especifico que el handler generico de abajo)
    @ExceptionHandler(DniDuplicadoException.class)
    public ResponseEntity<Map<String, String>> dniDuplicado(DniDuplicadoException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> runtime(RuntimeException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", ex.getMessage()));
    }
}
