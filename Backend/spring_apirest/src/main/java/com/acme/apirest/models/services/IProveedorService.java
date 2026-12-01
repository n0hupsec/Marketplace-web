package com.acme.apirest.models.services;

import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.acme.apirest.models.entity.Proveedor;

public interface IProveedorService {
    // Esta interfaz define los métodos que tendrá
    // que implementar nuestro servicio de proveedores
    public List<Proveedor> findAll();
    // Método get con paginación
    public Page<Proveedor> findAll(Pageable pageable);
    // Método save para crear o actualizar un proveedor
    public Proveedor save(Proveedor proveedor);
    // Método para buscar proveedor por nombre
    public List<Proveedor> findByNombreStartsWith(String term);
    // Método para buscar un proveedor por su id
    public Proveedor findById(UUID id);
    // Método para borrar un proveedor por su id
    public void delete(UUID id);
}
