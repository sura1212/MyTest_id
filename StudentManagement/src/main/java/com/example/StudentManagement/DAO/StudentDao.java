package com.example.StudentManagement.DAO;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import com.example.StudentManagement.Model.StudentEntity;
import com.example.StudentManagement.Reponsitory.StudentReponsitoty;

@Component 
public class StudentDao {
    public StudentReponsitoty reponsitoty;
    public  StudentDao(StudentReponsitoty reponsitoty){
        this.reponsitoty=reponsitoty;
    }
    public  StudentEntity Add(StudentEntity student){
        return reponsitoty.save(student);
        
    }
    public List<StudentEntity> getAll(){
        return reponsitoty.findAll();
    }
    public  StudentEntity getById(int id){
        return reponsitoty.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Student not found with id: " + id));
    }
    
   public  void delete(int id){
    reponsitoty.delete(getById(id));
   }

    
}
