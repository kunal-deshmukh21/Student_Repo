package com.example.demo.dto;

import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonFormat;

public record EducationRecord(
    long id,
    long education_type,
    String institute_name,
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd/MM/yyyy")
    LocalDate passing_date,
    String percentage
) { }
