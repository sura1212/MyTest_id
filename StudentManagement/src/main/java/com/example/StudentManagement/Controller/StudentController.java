package com.example.StudentManagement.Controller;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.StudentManagement.Model.StudentEntity;
import com.example.StudentManagement.Service.StudentService;

@RestController 
@CrossOrigin(origins = {"http://127.0.0.1:5500", "http://localhost:5500"})
@RequestMapping("/studentcontroller")
public class StudentController {
    public StudentService service;
    public  StudentController(StudentService service){
        this.service=service;
    }
    @GetMapping("/name")
    public String name(){
        return "pranay";
    }
    @PostMapping("/add")
    public  StudentEntity Add(@RequestBody StudentEntity student){
        return service.Add(student);
    }
    @GetMapping("/getall")
   public List<StudentEntity> getAll(){
    return service.getAll();
     }
     @GetMapping("/get/{id}")
     public StudentEntity getById(@PathVariable int id){
        return  service.getById(id);
     }
     @DeleteMapping("/delete")
     public String delete(@RequestParam int id){
        service.delete(id);
        return "deleted";
     }

    
}
