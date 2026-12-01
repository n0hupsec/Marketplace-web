package com.acme.apirest.models.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.acme.apirest.models.dao.IOfertaDAO;
import com.acme.apirest.models.entity.Oferta;

@Service
public class OfertaService implements IOfertaService {

    @Autowired
    private IOfertaDAO ofertaDAO;

    @Override
    @Transactional(readOnly = true)
    public List<Oferta> findByArticuloId(String articuloId) {
        return ofertaDAO.searchOfertaByArticulo(articuloId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Oferta> findByProveedorId(String proveedorId) {
        return ofertaDAO.searchOfertaByProveedor(proveedorId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Oferta> findByArticuloIdAndProveedorId(String articuloId, String proveedorId) {
        return ofertaDAO.searchOfertaByArticuloAndProveedor(articuloId, proveedorId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Oferta> findAll() {
        List<Oferta> ofertas = new ArrayList<>();
        ofertaDAO.findAll().forEach(ofertas::add);
        return ofertas;
    }

    @Override
    @Transactional()
    public Oferta save(Oferta oferta) {
        return ofertaDAO.save(oferta);
    }
    
}
