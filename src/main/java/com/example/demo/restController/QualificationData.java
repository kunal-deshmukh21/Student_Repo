package com.example.demo.restController;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.QualificationRecord;
import com.example.demo.model.Qualification;
import com.example.demo.service.QualificationService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

@RestController
@RequestMapping("/api")
public class QualificationData {

    @Autowired
    QualificationService qualificationService;

    @GetMapping("/getQualifications")
    public List<Qualification> getAllQualifications() {
        return qualificationService.getAllQualifications();
    }

    @PostMapping("/addQualificationData")
    public QualificationRecord addData(@RequestParam String qualification) {
        return qualificationService.saveData(qualification);
    }

}
