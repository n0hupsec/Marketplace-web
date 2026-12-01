package com.acme.apirest.security;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.Key;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.web.filter.OncePerRequestFilter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jws;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

/**
 * Valida el JWT (HS256) emitido por el microservicio de autenticacion (Node)
 * antes de permitir cualquier peticion al API de catalogo. El token se lee de
 * la cabecera "Authorization: Bearer ..." o de la cookie "token". Si falta o no
 * es valido, responde 401 y corta la peticion.
 *
 * El secreto debe ser el mismo que usa el servicio de auth (variable JWT_SECRET)
 * y tener al menos 32 bytes, requisito de HS256.
 */
public class JwtAuthFilter extends OncePerRequestFilter {

    private final Key key;

    public JwtAuthFilter(String secret) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {

        // El preflight CORS (OPTIONS) no lleva credenciales: se deja pasar para
        // que Spring responda las cabeceras CORS.
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            chain.doFilter(request, response);
            return;
        }

        String token = extraeToken(request);
        if (token == null) {
            deniega(response, "Falta el token de autenticacion");
            return;
        }

        try {
            Jws<Claims> jws = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token);
            // Token valido: deja disponible el id de usuario por si un controller lo necesita.
            request.setAttribute("userId", jws.getBody().get("id"));
            chain.doFilter(request, response);
        } catch (Exception e) {
            deniega(response, "Token invalido o expirado");
        }
    }

    private String extraeToken(HttpServletRequest request) {
        String auth = request.getHeader("Authorization");
        if (auth != null && auth.startsWith("Bearer ")) {
            return auth.substring(7);
        }
        if (request.getCookies() != null) {
            for (Cookie c : request.getCookies()) {
                if ("token".equals(c.getName())) {
                    return c.getValue();
                }
            }
        }
        return null;
    }

    private void deniega(HttpServletResponse response, String mensaje) throws IOException {
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write("{\"message\":\"" + mensaje + "\"}");
    }
}
