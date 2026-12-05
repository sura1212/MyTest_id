package com.example.SportsEquipmentManagementSystem.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.SportsEquipmentManagementSystem.Modele.SportsEntit;
import com.example.SportsEquipmentManagementSystem.Reponsitatn.SportsReponsitatatn;

@Component 
public class SportsDAO {
    private SportsReponsitatatn reponsitatatn;
    public SportsDAO(SportsReponsitatatn reponsitatatn){
        this.reponsitatatn=reponsitatatn;
    }
    public  SportsEntit getadd(SportsEntit sports){
        return   reponsitatatn.save(sports);
    }
    public List<SportsEntit> getALl(){
        return  reponsitatatn.findAll();
    }
    public  SportsEntit getById(int id){
        return reponsitatatn.findById(id)
            .orElseThrow(() -> new RuntimeException("Sports equipment not found with id: " + id));
    }
    public  SportsEntit getUpdate(int id, SportsEntit sports){
          SportsEntit oldData=reponsitatatn.findById(id)
              .orElseThrow(() -> new RuntimeException("Sports equipment not found with id: " + id));
          oldData.setName(sports.getName());
          oldData.setSportCategory(sports.getSportCategory());
          oldData.setBrand(sports.getBrand());
          oldData.setQuantity(sports.getQuantity());
          oldData.setPrice(sports.getPrice());
          oldData.setDate(sports.getDate());
          oldData.setEquipmentCondition(sports.getEquipmentCondition());
          return  reponsitatatn.save(oldData);
    }
    public  void delect(int id){
        reponsitatatn.deleteById(id);
        
    }
    
}
