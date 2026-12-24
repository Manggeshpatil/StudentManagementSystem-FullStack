package com.sms.student_management_api.service;
import org.springframework.jdbc.core.JdbcTemplate;
import com.sms.student_management_api.model.Student;
import com.sms.student_management_api.repository.StudentRepository;

import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final JdbcTemplate jdbcTemplate;
    private final StudentRepository studentRepository;

    public StudentService(JdbcTemplate jdbcTemplate, StudentRepository studentRepository) {
        this.jdbcTemplate = jdbcTemplate;
        this.studentRepository = studentRepository;
    }

    // Add Student
    public Student addStudent(Student student) {

    String sql = "INSERT INTO students " +
            "(roll_no, student_name, course, percentage) " +
            "VALUES (?, ?, ?, ?)";

    jdbcTemplate.update(
            sql,
            student.getRollNo(),
            student.getStudentName(),
            student.getCourse(),
            student.getPercentage()
    );

    return student;
}

    // Display All Students
    public Iterable<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Search Student By Roll Number
    public Student getStudentByRollNo(Integer rollNo) {
        return studentRepository.findById(rollNo).orElse(null);
    }

    // Update Student
    // Update Student Including Roll Number
public Student updateStudent(Integer rollNo, Student student) {

    Student existingStudent = studentRepository.findById(rollNo)
            .orElse(null);

    if (existingStudent == null) {
        return null;
    }

    Integer newRollNo = student.getRollNo();

    // Validate New Roll Number
    if (newRollNo == null || newRollNo <= 0) {
        throw new IllegalArgumentException("Invalid Roll Number!");
    }

    // Check Duplicate Roll Number
    if (!rollNo.equals(newRollNo)
            && studentRepository.existsById(newRollNo)) {
        throw new IllegalArgumentException("Roll Number Already Exists!");
    }

    // Update Database
    jdbcTemplate.update(
        "UPDATE students SET roll_no = ?, student_name = ?, course = ?, percentage = ? WHERE roll_no = ?",
        newRollNo,
        student.getStudentName(),
        student.getCourse(),
        student.getPercentage(),
        rollNo
    );

    return studentRepository.findById(newRollNo).orElse(null);
}
    // Delete Student
    public boolean deleteStudent(Integer rollNo) {

        if (!studentRepository.existsById(rollNo)) {
            return false;
        }

        studentRepository.deleteById(rollNo);
        return true;
    }
}
