package com.admitflow.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.GeneratedValue;
import java.time.LocalDateTime;

    @Entity
    @Table(name = "institution")
   

public class Institution {
    //id ,name ,code,created at, these are the field  
public Institution(){

}
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id ;

    @Column(name= "name",nullable = false,length=150)
        private String name ;
    
        @Column(name = "code", unique = true, nullable = false) // keep your actual DB column name here
private String code;  

            @Column(name= "created_at",insertable=false,updatable=false)
        private LocalDateTime createdAt ;

        // In Institution.java

        public String  getName(){
            return name ;//value take 
        }
        public void setName(String name ){
            this.name = name;//set take value for table 

        }

        public Long getId() {
            return id;
        }

        public String getCode() {
            return code;
        }

        public void setCode(String code) {
            this.code = code;
        }

        public LocalDateTime getCreatedAt() {
            return createdAt;
        }





}
