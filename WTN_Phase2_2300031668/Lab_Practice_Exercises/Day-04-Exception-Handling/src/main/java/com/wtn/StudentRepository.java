package com.wtn;


import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface StudentRepository extends JpaRepository<Student,Long>{
 java.util.Optional<Student> findByEmailIgnoreCase(String email);
 List<Student> findByDepartment(String department);
 List<Student> findByStudentName(String studentName);
 List<Student> findByMarksGreaterThan(Integer marks);
}
