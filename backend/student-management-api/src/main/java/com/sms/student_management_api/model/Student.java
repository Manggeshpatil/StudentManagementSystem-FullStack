
package com.sms.student_management_api.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;

@Table("students")
public class Student {

    @Id
    @Column("roll_no")
    private Integer rollNo;

    @Column("student_name")
    private String studentName;

    @Column("course")
    private String course;

    @Column("percentage")
    private Double percentage;

    public Student() {
    }

    public Student(Integer rollNo, String studentName,
                   String course, Double percentage) {
        this.rollNo = rollNo;
        this.studentName = studentName;
        this.course = course;
        this.percentage = percentage;
    }

    public Integer getRollNo() {
        return rollNo;
    }

    public void setRollNo(Integer rollNo) {
        this.rollNo = rollNo;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public Double getPercentage() {
        return percentage;
    }

    public void setPercentage(Double percentage) {
        this.percentage = percentage;
    }
}
