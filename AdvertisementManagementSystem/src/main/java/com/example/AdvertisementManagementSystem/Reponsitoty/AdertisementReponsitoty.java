package com.example.AdvertisementManagementSystem.Reponsitoty;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.AdvertisementManagementSystem.Model.AdertisementEntite;

public interface AdertisementReponsitoty  extends JpaRepository<AdertisementEntite ,Integer>{

    
} 