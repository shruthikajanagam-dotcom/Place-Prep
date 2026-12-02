
package com.placement.placeprep.controller;

import com.placement.placeprep.dto.RegisterRequest;
import com.placement.placeprep.dto.LoginRequest;
import com.placement.placeprep.entity.Student;
import com.placement.placeprep.service.StudentService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // Student Registration
    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(
            @Valid @RequestBody RegisterRequest request) {

        try {
            Student student = studentService.registerStudent(request);

            Map<String, Object> response = Map.of(
                    "message", "Student registered successfully",
                    "id", student.getId(),
                    "fullName", student.getFullName(),
                    "email", student.getEmail()
            );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // Student Login
    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(
            @RequestBody LoginRequest request) {

        try {
            Student student = studentService.loginStudent(
                    request.getEmail(),
                    request.getPassword()
            );

            Map<String, Object> response = Map.of(
                    "message", "Login successful",
                    "id", student.getId(),
                    "fullName", student.getFullName(),
                    "email", student.getEmail(),
                    "department", student.getDepartment()
            );

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", e.getMessage()));
        }
    }
}
