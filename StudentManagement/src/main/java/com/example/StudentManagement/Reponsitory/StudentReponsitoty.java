package com.example.StudentManagement.Reponsitory;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.StudentManagement.Model.StudentEntity;

public interface StudentReponsitoty extends JpaRepository<StudentEntity,Integer> {

    
} 