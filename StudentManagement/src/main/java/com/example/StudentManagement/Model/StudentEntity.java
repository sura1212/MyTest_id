package com.example.StudentManagement.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity 
public class StudentEntity {
    @Id 
    private int id;
    private String name;
    private String email;
    private String phone;
    private String dep;
    private int year;
    private  String admission_date;
    private String fee_status;
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public String getPhone() {
        return phone;
    }
    public void setPhone(String phone) {
        this.phone = phone;
    }
    public String getDep() {
        return dep;
    }
    public void setDep(String dep) {
        this.dep = dep;
    }
    public int getYear() {
        return year;
    }
    public void setYear(int year) {
        this.year = year;
    }
    public String getAdmission_date() {
        return admission_date;
    }
    public void setAdmission_date(String admission_date) {
        this.admission_date = admission_date;
    }
    public String getFee_status() {
        return fee_status;
    }
    public void setFee_status(String fee_status) {
        this.fee_status = fee_status;
    }

    
}
