package com.uncp.evalfinal.config;

import com.uncp.evalfinal.entity.Usuario;
import com.uncp.evalfinal.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(UsuarioRepository repo, PasswordEncoder encoder) {
        return args -> {
            if (!repo.existsByUsername("admin")) {
                repo.save(new Usuario("admin", encoder.encode("admin123")));
                System.out.println(">> Usuario de prueba creado: admin / admin123");
            }
        };
    }
}
