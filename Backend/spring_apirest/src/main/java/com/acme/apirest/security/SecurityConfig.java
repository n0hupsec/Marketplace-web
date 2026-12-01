package com.acme.apirest.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Registra el filtro JWT para todas las rutas del API (/api/*). Antes el API de
 * catalogo estaba completamente abierto: cualquiera podia leer, crear, editar o
 * borrar sin autenticacion. Con esto, el backend exige un token valido en vez
 * de confiar solo en la interfaz de Angular.
 */
@Configuration
public class SecurityConfig {

    @Value("${app.jwt.secret:}")
    private String jwtSecret;

    @Bean
    public FilterRegistrationBean<JwtAuthFilter> jwtFilter() {
        if (jwtSecret == null || jwtSecret.trim().isEmpty()) {
            throw new IllegalStateException(
                "Falta la variable de entorno JWT_SECRET. Debe coincidir con la del "
                + "microservicio de auth y tener al menos 32 caracteres.");
        }
        FilterRegistrationBean<JwtAuthFilter> registration = new FilterRegistrationBean<>();
        registration.setFilter(new JwtAuthFilter(jwtSecret));
        registration.addUrlPatterns("/api/*");
        registration.setOrder(1);
        return registration;
    }
}
