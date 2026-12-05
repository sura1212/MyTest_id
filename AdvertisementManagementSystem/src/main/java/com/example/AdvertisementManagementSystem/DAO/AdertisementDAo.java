package com.example.AdvertisementManagementSystem.DAO;
import java.util.List;

import org.springframework.stereotype.Component;

import com.example.AdvertisementManagementSystem.Model.AdertisementEntite;
import com.example.AdvertisementManagementSystem.Reponsitoty.AdertisementReponsitoty;

@Component 
public class AdertisementDAo {
    private  AdertisementReponsitoty reponsitoty;
    public  AdertisementDAo(AdertisementReponsitoty reponsitoty){
        this.reponsitoty=reponsitoty;
    }
  
    public AdertisementEntite insert(AdertisementEntite adertisement){
        return reponsitoty.save(adertisement);
    }

    public List<AdertisementEntite> show(){
        return reponsitoty.findAll();
    }
    public AdertisementEntite getById(int id){
        return  reponsitoty.findById(id).get();
    }
    public  AdertisementEntite getUpdate(int id ,AdertisementEntite adertisement){
        AdertisementEntite oldate=reponsitoty.findById(id).orElseThrow();
        oldate.setName(adertisement.getName());
        oldate.setAdvertisementTitle(adertisement.getAdvertisementTitle());
        oldate.setAdvertisementType(adertisement.getAdvertisementType());
        oldate.setPlatform(adertisement.getPlatform());
        oldate.setCampaignBudget(adertisement.getCampaignBudget());
        oldate.setDate(adertisement.getDate());
        oldate.setEndDate(adertisement.getEndDate());
        oldate.setCampaignStatus(adertisement.getCampaignStatus());
        return reponsitoty.save(oldate);
    }
    public  void  delet(int id){
         reponsitoty.deleteById(id);
    }
}
