package com.example.AdvertisementManagementSystem.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.AdvertisementManagementSystem.Model.AdertisementEntite;
import com.example.AdvertisementManagementSystem.Service.AdertisementService;

@RestController 
@CrossOrigin(origins = {"http://127.0.0.1:5501", "http://localhost:5501"})
@RequestMapping("/api/advertisements")
public class AdertisementController {
    private  AdertisementService service;
    public  AdertisementController(AdertisementService service){
        this.service=service;

    }
    @PostMapping
    public AdertisementEntite insert(@RequestBody AdertisementEntite advertisement){
        return service.insert(advertisement);
    }
    @GetMapping
    public List<AdertisementEntite> list(){
        return service.show();
    }
    @GetMapping("/{id}")
    public  AdertisementEntite getById(@PathVariable int id){
        return service.getById(id);
    }
    @PutMapping("/{id}")
    public AdertisementEntite update(@PathVariable int id, @RequestBody AdertisementEntite advertisement){
        return service.update(id, advertisement);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable int id){
        service.delet(id);
        return ResponseEntity.noContent().build();
    }

    
}
