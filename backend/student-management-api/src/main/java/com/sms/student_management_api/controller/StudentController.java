 
package com.sms.student_management_api.controller;

import com.sms.student_management_api.model.Student;
import com.sms.student_management_api.service.StudentService;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }
  
   // Add Student
@PostMapping
public ResponseEntity<?> addStudent(@RequestBody Student student) {

    if (studentService.getStudentByRollNo(student.getRollNo()) != null) {

        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body("Roll Number already exists! Please enter a different Roll Number.");
    }

    Student savedStudent = studentService.addStudent(student);

    return ResponseEntity.status(HttpStatus.CREATED)
            .body(savedStudent);
}
    // Display All Students
    @GetMapping
    public Iterable<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // Search Student
    @GetMapping("/{rollNo}")
    public ResponseEntity<Student> getStudentByRollNo(
            @PathVariable Integer rollNo) {

        Student student = studentService.getStudentByRollNo(rollNo);

        if (student == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(student);
    }

    // Update Student
@PutMapping("/{rollNo}")
public ResponseEntity<?> updateStudent(
        @PathVariable Integer rollNo,
        @RequestBody Student student) {

    try {

        Student updatedStudent =
                studentService.updateStudent(rollNo, student);

        if (updatedStudent == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedStudent);

    } catch (IllegalArgumentException e) {

        return ResponseEntity
                .badRequest()
                .body(e.getMessage());
    }
}
    // Delete Student
    @DeleteMapping("/{rollNo}")
    public ResponseEntity<String> deleteStudent(
            @PathVariable Integer rollNo) {

        boolean deleted = studentService.deleteStudent(rollNo);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok("Student Deleted Successfully!");
    }
}
