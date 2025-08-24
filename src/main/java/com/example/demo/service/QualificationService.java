package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.QualificationRecord;
import com.example.demo.model.Qualification;
import com.example.demo.repository.QualificationRepository;

@Service
public class QualificationService {

    @Autowired
    private QualificationRepository qualificationRepository;

    public List<Qualification> getAllQualifications(){
        return qualificationRepository.findAll();
    }

    public QualificationRecord saveData(String qualification){
        try{
            Qualification qualifications = new Qualification();
            qualifications.setQualification(qualification);

            Qualification saved = qualificationRepository.save(qualifications);

            return new QualificationRecord(saved.getId(),saved.getQualification());
        } catch(Exception e){
            throw new RuntimeException("Error Saving Data",e);
        }
    }

}
