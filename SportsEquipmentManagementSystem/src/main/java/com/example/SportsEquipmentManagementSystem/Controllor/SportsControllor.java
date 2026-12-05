package com.example.SportsEquipmentManagementSystem.Controllor;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.SportsEquipmentManagementSystem.Modele.SportsEntit;
import com.example.SportsEquipmentManagementSystem.service.SportsService;

@RestController 
@CrossOrigin(origins = {"http://localhost:5500", "http://127.0.0.1:5500"})
public class SportsControllor {
    private SportsService service;
    SportsControllor(SportsService service){
        this.service=service;
    }

    @GetMapping 
    public String name(){
        return "pranay";
    }

    @PostMapping("/sports")
    public SportsEntit addSports(@RequestBody SportsEntit sports) {
        return service.getadd(sports);
    }
    @GetMapping("/all")
    public List<SportsEntit> getAll(){
        return service.getAll();
    }
    @GetMapping("/getById/{id}")
    public  SportsEntit getById(@PathVariable  int id){
        return  service.getById(id);
    }
    @PutMapping("/update/{id}")
     public SportsEntit updata(@PathVariable int id,
        @RequestBody SportsEntit sport){
           return service.getUpdate(id, sport);
        }   
    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable int id) {
        service.delect(id);
        return "Deleted";
    }    
    
    
}
