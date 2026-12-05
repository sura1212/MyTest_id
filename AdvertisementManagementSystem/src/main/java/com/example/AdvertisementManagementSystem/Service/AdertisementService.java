package com.example.AdvertisementManagementSystem.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.AdvertisementManagementSystem.DAO.AdertisementDAo;
import com.example.AdvertisementManagementSystem.Model.AdertisementEntite;

@Service 
public class AdertisementService {
    private  AdertisementDAo dao;
    public  AdertisementService(AdertisementDAo dao){
        this.dao=dao;

    }
    public  AdertisementEntite insert(AdertisementEntite adertisement){
        return dao.insert(adertisement);
    }

    public List<AdertisementEntite> show(){
        return dao.show();
    }
    public  AdertisementEntite getById(int id){
        return dao.getById(id);
    }
    public  AdertisementEntite update(int id, AdertisementEntite adertisement){
        return  dao.getUpdate(id, adertisement);
    }
    public  void delet(int id){
        dao.delet(id);
    }
}
