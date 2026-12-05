package com.example.SportsEquipmentManagementSystem.Modele;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity 
public class SportsEntit {
    @Id 
   
    private  int id;
    private String name;
    private  String sportCategory;
    private  String brand;
    private  int quantity;
    private double price;
    private  LocalDate date;
    private  String equipmentCondition;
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
    public String getSportCategory() {
        return sportCategory;
    }
    public void setSportCategory(String sportCategory) {
        this.sportCategory = sportCategory;
    }
    public String getBrand() {
        return brand;
    }
    public void setBrand(String brand) {
        this.brand = brand;
    }
    public int getQuantity() {
        return quantity;
    }
    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
    public double getPrice() {
        return price;
    }
    public void setPrice(double price) {
        this.price = price;
    }
    public LocalDate getDate() {
        return date;
    }
    public void setDate(LocalDate date) {
        this.date = date;
    }
    public String getEquipmentCondition() {
        return equipmentCondition;
    }
    public void setEquipmentCondition(String equipmentCondition) {
        this.equipmentCondition = equipmentCondition;
    }
    
    
}
