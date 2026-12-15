package com.uncp.evalfinal.dto;

public class AuthResponse {
    private String token;
    private String username;
    private String mensaje;
    public AuthResponse(String token, String username, String mensaje) {
        this.token = token;
        this.username = username;
        this.mensaje = mensaje;
    }
    public String getToken() { return token; }
    public String getUsername() { return username; }
    public String getMensaje() { return mensaje; }
}
