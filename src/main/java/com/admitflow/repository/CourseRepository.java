package com.admitflow.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.admitflow.entity.Course;

public interface  CourseRepository extends JpaRepository<Course, Long>{

        boolean existsByCode(String code);

}
