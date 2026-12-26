package com.admitflow.service;
import com.admitflow.entity.Institution;

import com.admitflow.repository.InstitutionRepository;
 import org.springframework.stereotype.Service;
@Service
public class InstitutionService {
    private final InstitutionRepository institutionRepository;
    
    public InstitutionService(InstitutionRepository institutionRepository){
        this.institutionRepository= institutionRepository;
    }

    public Institution createInstitution(Institution  institution){

            if(institutionRepository .existsByCode(institution.getCode())){
        throw new RuntimeException("Institute code alredy exists");
    }


        return institutionRepository.save(institution);
    }
}
