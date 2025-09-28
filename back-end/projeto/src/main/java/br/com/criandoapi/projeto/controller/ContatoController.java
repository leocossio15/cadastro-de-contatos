package br.com.criandoapi.projeto.controller;

import org.springframework.web.bind.annotation.*;

import model.Contato;
import services.ContatoServices;

import java.util.List;

@RestController // Controlador REST para gerenciar os endpoints relacionados aos contatos
@CrossOrigin("*") // Permite que a API seja acessada de qualquer origem
@RequestMapping("/api/contatos") // Define o caminho base para os endpoints
public class ContatoController {

    private ContatoServices cs;

    public ContatoController() {
        cs = new ContatoServices();
    }

    @PostMapping
    public void adicionar(@RequestBody Contato ctt) {
        cs.addContato(ctt);
    }

    @PutMapping("/{id}")
    public void atualizar(@PathVariable int id, @RequestBody Contato ctt) {
        ctt.setId(id);
        cs.updateById(ctt);
    }
    
    @DeleteMapping("/{id}")
    public void remover(@PathVariable int id) {
        cs.deleteById(id);
    }

    @GetMapping
    public List<Contato> consultaTudo() {
        return cs.getAll();
    }
    
    @GetMapping("/{id}")
    public Contato consultaPorId(@PathVariable int id) {
        Contato contato = cs.getById(id);
        if (contato == null) {
            throw new RuntimeException("Contato não encontrado com id: " + id);
        }
        return contato;
    }


}