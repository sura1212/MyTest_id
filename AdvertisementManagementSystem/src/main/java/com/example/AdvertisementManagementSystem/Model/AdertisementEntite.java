package com.example.AdvertisementManagementSystem.Model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity 
public class AdertisementEntite {
    @Id 
    private  int id;
    private String advertisementTitle;
    private  String name;
    private  String advertisementType;
    private String platform;
    private double campaignBudget;
    private  LocalDate date;
    private LocalDate endDate;
    private String campaignStatus;
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public String getAdvertisementTitle() {
        return advertisementTitle;
    }
    public void setAdvertisementTitle(String advertisementTitle) {
        this.advertisementTitle = advertisementTitle;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getAdvertisementType() {
        return advertisementType;
    }
    public void setAdvertisementType(String advertisementType) {
        this.advertisementType = advertisementType;
    }
    public String getPlatform() {
        return platform;
    }
    public void setPlatform(String platform) {
        this.platform = platform;
    }
    public double getCampaignBudget() {
        return campaignBudget;
    }
    public void setCampaignBudget(double campaignBudget) {
        this.campaignBudget = campaignBudget;
    }
    public LocalDate getDate() {
        return date;
    }
    public void setDate(LocalDate date) {
        this.date = date;
    }
    public LocalDate getEndDate() {
        return endDate;
    }
    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }
    public String getCampaignStatus() {
        return campaignStatus;
    }
    public void setCampaignStatus(String campaignStatus) {
        this.campaignStatus = campaignStatus;
    }




    
}
