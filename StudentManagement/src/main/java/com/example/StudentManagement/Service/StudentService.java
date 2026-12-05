package com.example.StudentManagement.Service;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.StudentManagement.DAO.StudentDao;
import com.example.StudentManagement.Model.StudentEntity;

@Service 
public class StudentService {
    public final StudentDao deo;
    public  StudentService(StudentDao deo){
        this.deo=deo;
    }
    public  StudentEntity Add(StudentEntity student){
        return deo.Add(student);
    }
    public List<StudentEntity> getAll(){
        return  deo.getAll();
    }
    public  StudentEntity getById(int id){
        return  deo.getById(id);
    }
    public  void delete(int id){
        deo.delete(id);
    }
    
}
