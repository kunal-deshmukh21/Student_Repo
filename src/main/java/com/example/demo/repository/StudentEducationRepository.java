package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.model.Student_Education;

@Repository
public interface StudentEducationRepository extends JpaRepository<Student_Education , Long> {


}
