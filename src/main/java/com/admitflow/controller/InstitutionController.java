package com.admitflow.controller;
import com.admitflow.entity.Institution;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.admitflow.service.InstitutionService;

@RestController
@RequestMapping("api/institutions")
public class InstitutionController {
    private final InstitutionService institutionService ;

    public InstitutionController(InstitutionService institutionService){
this.institutionService = institutionService;
    }


    @PostMapping
    public Institution createInstitution(@RequestBody Institution institution){
        return institutionService.createInstitution(institution);
    }
    
}
