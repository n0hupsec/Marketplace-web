package com.acme.apirest.security;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.test.util.ReflectionTestUtils;

import io.jsonwebtoken.security.WeakKeyException;

/**
 * La aplicación debe negarse a arrancar con un secreto JWT ausente o débil,
 * en lugar de usar un valor por defecto inseguro.
 */
class SecurityConfigTest {

    private static SecurityConfig configWith(String secret) {
        SecurityConfig config = new SecurityConfig();
        ReflectionTestUtils.setField(config, "jwtSecret", secret);
        return config;
    }

    @Test
    void noArrancaSinJwtSecret() {
        IllegalStateException ex = assertThrows(IllegalStateException.class,
                () -> configWith("").jwtFilter());
        assertTrue(ex.getMessage().contains("JWT_SECRET"));
    }

    @Test
    void noArrancaConUnSecretoDemasiadoCorto() {
        assertThrows(WeakKeyException.class, () -> configWith("corto").jwtFilter());
    }

    @Test
    void registraElFiltroSobreTodoElApi() {
        FilterRegistrationBean<JwtAuthFilter> registration =
                configWith("secreto-de-pruebas-de-al-menos-32-caracteres-1234").jwtFilter();

        assertNotNull(registration.getFilter());
        assertTrue(registration.getUrlPatterns().contains("/api/*"));
    }
}
