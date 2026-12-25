package com.admitflow.repository;

import com.admitflow.entity.Institution;
import org.springframework.data.jpa.repository.JpaRepository;
public interface InstitutionRepository extends JpaRepository<Institution,Long>{
    boolean existsByCode(String code);
}

