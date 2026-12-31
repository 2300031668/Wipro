package com.wtn;


import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface StudentRepository extends JpaRepository<Student,Long>{Optional<Student> findByEmailIgnoreCase(String email);List<Student> findByStudentNameContainingIgnoreCase(String name);}
