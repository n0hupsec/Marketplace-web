package com.acme.apirest.controllers;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import java.util.UUID;

import javax.servlet.http.Cookie;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.jayway.jsonpath.JsonPath;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

/**
 * Tests de integración del API REST levantando la aplicación completa
 * (con H2 en memoria): el filtro JWT protege todas las rutas y el CRUD
 * funciona de punta a punta.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ApiIntegrationTest {

    @Autowired
    private MockMvc mvc;

    @Value("${app.jwt.secret}")
    private String secret;

    private Cookie sesion() {
        Key key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        String token = Jwts.builder()
                .claim("id", "u1")
                .claim("email", "ana@test.com")
                .setExpiration(new Date(System.currentTimeMillis() + 60_000))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
        return new Cookie("token", token);
    }

    // --- Sin sesión: todo el API devuelve 401 (antes estaba abierto) ---

    @Test
    void listarArticulosSinTokenDevuelve401() throws Exception {
        mvc.perform(get("/api/articulos")).andExpect(status().isUnauthorized());
    }

    @Test
    void listarProveedoresSinTokenDevuelve401() throws Exception {
        mvc.perform(get("/api/proveedores")).andExpect(status().isUnauthorized());
    }

    @Test
    void listarOfertasSinTokenDevuelve401() throws Exception {
        mvc.perform(get("/api/ofertas")).andExpect(status().isUnauthorized());
    }

    @Test
    void borrarSinTokenDevuelve401() throws Exception {
        mvc.perform(delete("/api/articulos/" + UUID.randomUUID())).andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/proveedores/" + UUID.randomUUID())).andExpect(status().isUnauthorized());
    }

    // --- Con sesión válida ---

    @Test
    void conTokenValidoSeListanArticulosYOfertas() throws Exception {
        mvc.perform(get("/api/articulos").cookie(sesion()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.articulos").isArray());
        mvc.perform(get("/api/ofertas").cookie(sesion()))
                .andExpect(status().isOk());
    }

    @Test
    void crudCompletoDeProveedores() throws Exception {
        String nuevo = "{\"nombre\":\"Proveedor Test\",\"cif\":\"B12345678\","
                + "\"email\":\"prov@test.com\",\"localidad\":\"Madrid\",\"telefono\":\"600000000\"}";

        // Crear
        mvc.perform(post("/api/proveedores").cookie(sesion())
                .contentType(MediaType.APPLICATION_JSON).content(nuevo))
                .andExpect(status().isCreated());

        // Listar y obtener su id
        MvcResult lista = mvc.perform(get("/api/proveedores").cookie(sesion()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andReturn();
        String id = JsonPath.read(lista.getResponse().getContentAsString(), "$[0].id");

        // Ver uno
        mvc.perform(get("/api/proveedores/" + id).cookie(sesion()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("Proveedor Test"));

        // Editar
        String editado = "{\"nombre\":\"Proveedor Editado\",\"cif\":\"B12345678\","
                + "\"email\":\"prov@test.com\",\"localidad\":\"Sevilla\",\"telefono\":\"600000000\"}";
        mvc.perform(put("/api/proveedores/" + id).cookie(sesion())
                .contentType(MediaType.APPLICATION_JSON).content(editado))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.localidad").value("Sevilla"));

        // Borrar
        mvc.perform(delete("/api/proveedores/" + id).cookie(sesion()))
                .andExpect(status().isOk());
        mvc.perform(get("/api/proveedores").cookie(sesion()))
                .andExpect(jsonPath("$", hasSize(0)));
    }
}
