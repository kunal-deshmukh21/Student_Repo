package com.example.demo.restController;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

// import com.example.demo.dto.EducationRecord;
import com.example.demo.dto.StudentRecord;
import com.example.demo.dto.StudentResponse;
import com.example.demo.encryptClass.AESUtil;
import com.example.demo.encryptClass.FileUtil;
import com.example.demo.encryptiondto.DecryptedStudentPayload;
import com.example.demo.encryptiondto.EncryptedRequest;
import com.example.demo.service.StudentService;
// import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.fasterxml.jackson.datatype.jsr310.deser.LocalDateDeserializer;
import com.fasterxml.jackson.datatype.jsr310.ser.LocalDateSerializer;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api")
public class AddData {

    @Autowired
    StudentService studentService;

    @Autowired
    ObjectMapper objectMapper;

    // @PostMapping("/addStudentData")
    // public StudentRecord addData(@RequestParam String name,
    // @RequestParam String dob,
    // @RequestParam String mobile_no,
    // @RequestParam String email,
    // @RequestParam("n_password") String password,
    // @RequestParam("re_password") String rePassword,
    // @RequestParam("profile_image") MultipartFile profile_image,
    // @RequestParam("educationData") String educationDataJson) throws Exception {

    // DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");
    // LocalDate localDob = LocalDate.parse(dob, formatter);

    // List<EducationRecord> educationData = objectMapper.readValue(
    // educationDataJson, new TypeReference<List<EducationRecord>>() {

    // });

    // return studentService.saveData(name, localDob, mobile_no, email, password,
    // profile_image, educationData);
    // }

    @PostMapping("/addStudentData")
    public ResponseEntity<StudentRecord> addDataEncrypted(@RequestBody EncryptedRequest request) throws Exception {
        // Decrypt both student data and image
        Map<String, String> decrypted = AESUtil.decryptBoth(request.getPayload());

        String decryptedJson = decrypted.get("data");

        // Configure date module (dd/MM/yyyy)
        JavaTimeModule module = new JavaTimeModule();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        module.addSerializer(LocalDate.class, new LocalDateSerializer(formatter));
        module.addDeserializer(LocalDate.class, new LocalDateDeserializer(formatter));
        objectMapper.registerModule(module);

        // Map decrypted JSON to DTO
        DecryptedStudentPayload payload = objectMapper.readValue(decryptedJson, DecryptedStudentPayload.class);

        // Parse DOB
        LocalDate dob = LocalDate.parse(payload.getDob(), formatter);

        // Convert (already decrypted) Base64 image -> MultipartFile
        MultipartFile image = null;
        if (decrypted.containsKey("image")) {
            image = FileUtil.base64ToMultipart(decrypted.get("image"));
        }

        if (image == null) {
            throw new RuntimeException("Profile image is missing or could not be converted.");
        }

        String nPassword = payload.getN_password();
        String rePassword = payload.getRe_password();

        if (!(nPassword != null && nPassword.equals(rePassword))) {
            throw new RuntimeException("Passwords do not match.");
        }
        // Save using service
        StudentRecord saved = studentService.saveData(
                payload.getName(),
                dob,
                payload.getMobileNo(),
                payload.getEmail(),
                payload.getN_password(),
                image,
                payload.getEducationData());

        return ResponseEntity.ok(saved);
    }

    // @GetMapping("/getAllStudents")
    // public List<StudentResponse> getAllStudents() {
    // return studentService.getAllStudents();
    // }

    @GetMapping("/getAllStudents")
    public String getAllStudents() {
        List<StudentResponse> students = studentService.getAllStudents();

        try {
            String json = objectMapper.writeValueAsString(students);
            return AESUtil.encrypt(json); // custom AES util
        } catch (Exception e) {
            throw new RuntimeException("Encryption failed", e);
        }
    }

    // @DeleteMapping("/deleteStudent/{id}")
    // public ResponseEntity<String> deleteStudent(@PathVariable Long id) {
    // boolean deleted = studentService.deleteStudentById(id);
    // if (deleted) {
    // return ResponseEntity.ok("Student deleted successfully");
    // } else {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found");
    // }
    // }

    @DeleteMapping("/deleteStudent")
    public ResponseEntity<String> deleteStudent(@RequestParam("id") String encryptedId) {
        try {
            // Decrypt studentId
            String decryptedIdStr = AESUtil.decrypt(encryptedId);
            Long studentId = Long.parseLong(decryptedIdStr);

            boolean deleted = studentService.deleteStudentById(studentId);
            if (deleted) {
                return ResponseEntity.ok("Student deleted successfully");
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found");
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Decryption failed");
        }
    }

}
