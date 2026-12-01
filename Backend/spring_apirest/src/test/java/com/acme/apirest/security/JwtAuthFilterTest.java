package com.acme.apirest.security;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

import javax.servlet.http.Cookie;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

/**
 * Tests unitarios del filtro que protege el API de catálogo: sin token válido
 * no se llega a ningún controller.
 */
class JwtAuthFilterTest {

    private static final String SECRET = "secreto-de-pruebas-de-al-menos-32-caracteres-1234";

    /**
     * Token emitido por el microservicio de auth real (jsonwebtoken de Node,
     * HS256) con el mismo secreto. Comprueba la interoperabilidad Node -> Java.
     */
    private static final String NODE_TOKEN =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
        + "eyJpZCI6InUxIiwibm9tYnJlIjoiQW5hIiwiYXBlbGxpZG9zIjoiVGVzdCIsImVtYWlsIjoiYW5hQHRlc3QuY29tIiwiaWF0IjoxNzk2MTM1MDc5fQ."
        + "6xEmoX7l2Bp4fw7YkZwDrLXBzve-mpR_In1kGMpTHbo";

    private final JwtAuthFilter filter = new JwtAuthFilter(SECRET);

    private static String token(String secret, long ttlMillis) {
        Key key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        long now = System.currentTimeMillis();
        return Jwts.builder()
                .claim("id", "u1")
                .claim("email", "ana@test.com")
                .setIssuedAt(new Date(now))
                .setExpiration(new Date(now + ttlMillis))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    private static MockHttpServletRequest get() {
        return new MockHttpServletRequest("GET", "/api/articulos");
    }

    private MockHttpServletResponse run(MockHttpServletRequest req, MockFilterChain chain) throws Exception {
        MockHttpServletResponse res = new MockHttpServletResponse();
        filter.doFilter(req, res, chain);
        return res;
    }

    @Test
    void sinTokenResponde401YNoLlegaAlController() throws Exception {
        MockFilterChain chain = new MockFilterChain();
        MockHttpServletResponse res = run(get(), chain);

        assertEquals(401, res.getStatus());
        assertNull(chain.getRequest(), "la petición no debe continuar");
        assertTrue(res.getContentAsString().contains("Falta el token"));
    }

    @Test
    void conTokenValidoEnCookieDejaPasar() throws Exception {
        MockHttpServletRequest req = get();
        req.setCookies(new Cookie("token", token(SECRET, 60_000)));
        MockFilterChain chain = new MockFilterChain();

        MockHttpServletResponse res = run(req, chain);

        assertEquals(200, res.getStatus());
        assertNotNull(chain.getRequest(), "la petición debe continuar");
        assertEquals("u1", req.getAttribute("userId"));
    }

    @Test
    void conTokenValidoEnCabeceraBearerDejaPasar() throws Exception {
        MockHttpServletRequest req = get();
        req.addHeader("Authorization", "Bearer " + token(SECRET, 60_000));
        MockFilterChain chain = new MockFilterChain();

        run(req, chain);

        assertNotNull(chain.getRequest());
    }

    @Test
    void aceptaUnTokenEmitidoPorElMicroservicioDeNode() throws Exception {
        MockHttpServletRequest req = get();
        req.setCookies(new Cookie("token", NODE_TOKEN));
        MockFilterChain chain = new MockFilterChain();

        MockHttpServletResponse res = run(req, chain);

        assertEquals(200, res.getStatus());
        assertNotNull(chain.getRequest());
        assertEquals("u1", req.getAttribute("userId"));
    }

    @Test
    void rechazaUnTokenFirmadoConOtroSecreto() throws Exception {
        MockHttpServletRequest req = get();
        req.setCookies(new Cookie("token", token("otro-secreto-distinto-tambien-de-32-caracteres!", 60_000)));
        MockFilterChain chain = new MockFilterChain();

        MockHttpServletResponse res = run(req, chain);

        assertEquals(401, res.getStatus());
        assertNull(chain.getRequest());
    }

    @Test
    void rechazaUnTokenCaducado() throws Exception {
        MockHttpServletRequest req = get();
        req.setCookies(new Cookie("token", token(SECRET, -60_000)));
        MockFilterChain chain = new MockFilterChain();

        MockHttpServletResponse res = run(req, chain);

        assertEquals(401, res.getStatus());
        assertTrue(res.getContentAsString().contains("invalido o expirado"));
    }

    @Test
    void rechazaUnTokenConElContenidoManipulado() throws Exception {
        String[] parts = token(SECRET, 60_000).split("\\.");
        String payloadFalso = java.util.Base64.getUrlEncoder().withoutPadding()
                .encodeToString("{\"id\":\"admin\",\"email\":\"admin@test.com\"}".getBytes(StandardCharsets.UTF_8));
        MockHttpServletRequest req = get();
        req.setCookies(new Cookie("token", parts[0] + "." + payloadFalso + "." + parts[2]));
        MockFilterChain chain = new MockFilterChain();

        MockHttpServletResponse res = run(req, chain);

        assertEquals(401, res.getStatus());
        assertNull(chain.getRequest());
    }

    @Test
    void rechazaUnTokenMalformado() throws Exception {
        MockHttpServletRequest req = get();
        req.addHeader("Authorization", "Bearer esto-no-es-un-jwt");
        MockFilterChain chain = new MockFilterChain();

        assertEquals(401, run(req, chain).getStatus());
    }

    @Test
    void dejaPasarElPreflightCorsSinToken() throws Exception {
        MockHttpServletRequest req = new MockHttpServletRequest("OPTIONS", "/api/articulos");
        MockFilterChain chain = new MockFilterChain();

        run(req, chain);

        assertNotNull(chain.getRequest(), "el preflight OPTIONS no lleva credenciales y debe pasar");
    }
}
