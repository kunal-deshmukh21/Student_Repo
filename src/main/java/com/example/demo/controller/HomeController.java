package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.demo.dto.StudentResponse;
import com.example.demo.service.StudentService;

import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequestMapping("/test")
public class HomeController {

    @Autowired
    StudentService studentService;

    @GetMapping("/addData")
    public String AddData() {
        return "addData";
    }

    @GetMapping("/addQualification")
    public String addQualification() {
        return "addQualification";
    }

    @GetMapping("/updateStudentData")
    public String showUpdateStudentPage(@RequestParam("id") Long studentId, Model model) {
        StudentResponse student = studentService.getStudentById(studentId);
        model.addAttribute("student", student);
        return "updateStudent"; 
    }

}
