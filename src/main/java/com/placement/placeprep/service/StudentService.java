package com.placement.placeprep.service;

import com.placement.placeprep.dto.RegisterRequest;
import com.placement.placeprep.entity.Student;
import com.placement.placeprep.repository.StudentRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Student Registration
    @Transactional
    public Student registerStudent(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (studentRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists");
        }

        Student student = new Student();
        student.setFullName(request.getFullName().trim());
        student.setEmail(email);
        student.setPhone(request.getPhone());
        student.setDepartment(request.getDepartment());
        student.setGraduationYear(request.getGraduationYear());
        student.setCgpa(request.getCgpa());

        // Store an encrypted password hash, never the original password
        student.setPasswordHash(
                passwordEncoder.encode(request.getPassword()));

        return studentRepository.save(student);
    }

    // Student Login
    public Student loginStudent(String email, String password) {

        String normalizedEmail = email.trim().toLowerCase();

        Student student = studentRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid email or password"));

        if (!passwordEncoder.matches(
                password, student.getPasswordHash())) {
            throw new IllegalArgumentException(
                    "Invalid email or password");
        }

        return student;
    }
}