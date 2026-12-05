package com.example.SportsEquipmentManagementSystem.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.SportsEquipmentManagementSystem.DAO.SportsDAO;
import com.example.SportsEquipmentManagementSystem.Modele.SportsEntit;

@Service 
public class SportsService {
    private SportsDAO dao;
    SportsService(SportsDAO dao){
        this.dao=dao;

    }
    public  SportsEntit getadd(SportsEntit getadd){
        return dao.getadd(getadd);
    }
    public  List<SportsEntit> getAll(){
        return  dao.getALl();
    }
    public  SportsEntit getById(int id){
        return  dao.getById(id);
    }
    public  SportsEntit getUpdate(int id, SportsEntit sport){
        return dao.getUpdate(id, sport);
    }
    public  void delect(int id){
        dao.delect(id);
    }
}
