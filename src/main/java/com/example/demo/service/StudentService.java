package com.example.demo.service;

import com.example.demo.dto.EducationRecord;
import com.example.demo.dto.EducationResponse;
import com.example.demo.dto.StudentRecord;
import com.example.demo.dto.StudentResponse;
import com.example.demo.filesave.FileStorageService;
import com.example.demo.model.Qualification;
import com.example.demo.model.Student;
import com.example.demo.model.Student_Education;
import com.example.demo.repository.QualificationRepository;
import com.example.demo.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
// import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private QualificationRepository qualificationRepository;

    @Autowired
    private FileStorageService fileStorageService;

    // ---------- Save Student ----------
    public StudentRecord saveData(String name, LocalDate dob, String mobileNo,
            String email, String password,
            MultipartFile profileImage, List<EducationRecord> educationData) throws Exception {
        try {
            Student student = new Student();
            student.setName(name);
            student.setDob(dob);
            student.setEmail(email);
            student.setMobileNo(mobileNo);
            student.setPassword(password);
            student.setCreatedDate(LocalDateTime.now());

            if (profileImage != null && !profileImage.isEmpty()) {
                String filePath = fileStorageService.saveFile(profileImage, "student_profiles");
                student.setProfileImagePath(filePath);
            }

            // Prepare education list
            List<Student_Education> studentEducationList = new ArrayList<>();
            List<EducationRecord> eduRecordList = new ArrayList<>();
            // DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");

            for (EducationRecord edu : educationData) {
                Student_Education studentEducation = new Student_Education();
                studentEducation.setStudent(student);

                Qualification qualification = qualificationRepository.findById(edu.education_type())
                        .orElseThrow(() -> new RuntimeException("Invalid Qualification ID " + edu.education_type()));

                studentEducation.setQualification(qualification);
                studentEducation.setInstituteName(edu.institute_name());
                studentEducation.setPassingDate(edu.passing_date()); // LocalDate
                studentEducation.setPercentage(edu.percentage());

                studentEducationList.add(studentEducation);

                // Prepare DTO for return
                eduRecordList.add(new EducationRecord(
                        0,
                        edu.education_type(),
                        edu.institute_name(),
                        edu.passing_date(),
                        edu.percentage()));
            }

            student.setEducationList(studentEducationList);

            // Save student with education
            Student saved = studentRepository.save(student);

            return new StudentRecord(
                    saved.getId(),
                    saved.getName(),
                    saved.getDob(),
                    saved.getMobileNo(),
                    saved.getEmail(),
                    saved.getPassword(),
                    saved.getProfileImagePath(),
                    eduRecordList);

        } catch (IOException e) {
            throw new RuntimeException("Error saving profile image", e);
        }
    }

    // ---------- Get All Students ----------
    public List<StudentResponse> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        List<StudentResponse> studentRecords = new ArrayList<>();

        for (Student student : students) {
            List<EducationResponse> eduRecords = new ArrayList<>();
            if (student.getEducationList() != null) {
                for (Student_Education edu : student.getEducationList()) {
                    eduRecords.add(new EducationResponse(
                            edu.getId(),
                            edu.getQualification().getQualification(), // <-- send name, not ID
                            edu.getInstituteName(),
                            edu.getPassingDate(),
                            edu.getPercentage()));
                }
            }

            studentRecords.add(new StudentResponse(
                    student.getId(),
                    student.getName(),
                    student.getDob(),
                    student.getMobileNo(),
                    student.getEmail(),
                    student.getPassword(),
                    student.getProfileImagePath(),
                    eduRecords));
        }

        return studentRecords;
    }

    // ---------- Get Single Student by ID ----------
    public StudentResponse getStudentById(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with ID: " + studentId));

        List<EducationResponse> eduRecords = new ArrayList<>();
        if (student.getEducationList() != null) {
            for (Student_Education edu : student.getEducationList()) {
                eduRecords.add(new EducationResponse(
                        edu.getId(),
                        edu.getQualification().getQualification(), // send name, not ID
                        edu.getInstituteName(),
                        edu.getPassingDate(),
                        edu.getPercentage()));
            }
        }

        return new StudentResponse(
                student.getId(),
                student.getName(),
                student.getDob(),
                student.getMobileNo(),
                student.getEmail(),
                student.getPassword(),
                student.getProfileImagePath(),
                eduRecords);
    }

    public boolean deleteStudentById(Long id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }

}
