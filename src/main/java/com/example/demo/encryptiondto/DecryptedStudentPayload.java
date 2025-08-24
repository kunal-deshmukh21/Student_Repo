package com.example.demo.encryptiondto;

import java.util.List;

import com.example.demo.dto.EducationRecord;
// import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DecryptedStudentPayload {
    private String name;
    private String dob;
    private String mobileNo;
    private String email;
    private String n_password;
    private String re_password;
    private String image; 
    private List<EducationRecord> educationData;
}
