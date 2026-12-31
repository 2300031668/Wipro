package com.wtn;


import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.*;
import java.util.*;
public interface StudentRepository extends JpaRepository<Student,Long>{
 List<Student> findByDepartment(String department);
 List<Student> findByStudentName(String studentName);
 List<Student> findByMarksGreaterThan(Integer marks);
 Page<Student> findByDepartmentIgnoreCase(String department,Pageable page);
 Optional<Student> findByEmailIgnoreCase(String email);
 @Query("select s from Student s where lower(s.department)=lower(:department) and s.marks>=:minimum order by s.marks desc")
 List<Student> highAchievers(@Param("department") String department,@Param("minimum") int minimum);
}
