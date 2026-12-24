package com.sms.student_management_api.repository;

import com.sms.student_management_api.model.Student;
import org.springframework.data.repository.CrudRepository;

public interface StudentRepository extends CrudRepository<Student, Integer> {

}
