package com.example.demo.dto;

import java.time.LocalDate;
import java.util.List;

public record StudentResponse(Long id, String name,LocalDate dob,String mobileNo, String email , String password,String profileImagePath,
List<EducationResponse> educationList
) {

}
