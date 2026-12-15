package com.uncp.evalfinal.exception;

/**
 * Se lanza cuando se intenta registrar o actualizar un estudiante
 * con un DNI que ya pertenece a otro estudiante.
 * El GlobalExceptionHandler la traduce a HTTP 409 (Conflict).
 */
public class DniDuplicadoException extends RuntimeException {
    public DniDuplicadoException(String dni) {
        super("Ya existe un estudiante con el DNI " + dni);
    }
}
