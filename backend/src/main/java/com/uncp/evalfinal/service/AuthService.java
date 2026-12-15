package com.uncp.evalfinal.service;

import com.uncp.evalfinal.dto.AuthRequest;
import com.uncp.evalfinal.dto.AuthResponse;
import com.uncp.evalfinal.entity.Usuario;
import com.uncp.evalfinal.repository.UsuarioRepository;
import com.uncp.evalfinal.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service

// Servicio de autenticacion: registro y login con generacion de JWT
public class AuthService {

    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    public AuthResponse registrar(AuthRequest req) {
        if (usuarioRepository.existsByUsername(req.getUsername())) {
            throw new RuntimeException("El usuario ya existe");
        }
        Usuario u = new Usuario(req.getUsername(), passwordEncoder.encode(req.getPassword()));
        usuarioRepository.save(u);
        String token = jwtUtil.generarToken(u.getUsername());
        return new AuthResponse(token, u.getUsername(), "Usuario registrado correctamente");
    }

    public AuthResponse login(AuthRequest req) {
        Usuario u = usuarioRepository.findByUsername(req.getUsername())
                .orElseThrow(() -> new RuntimeException("Credenciales invalidas"));
        if (!passwordEncoder.matches(req.getPassword(), u.getPassword())) {
            throw new RuntimeException("Credenciales invalidas");
        }
        String token = jwtUtil.generarToken(u.getUsername());
        return new AuthResponse(token, u.getUsername(), "Login exitoso");
    }
}
