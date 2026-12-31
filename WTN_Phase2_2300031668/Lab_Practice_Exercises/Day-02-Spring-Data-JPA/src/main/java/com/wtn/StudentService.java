package com.wtn;


import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.List;
@Service public class StudentService{
 private final StudentRepository repo;
 public StudentService(StudentRepository repo){this.repo=repo;}
 public List<Student> all(){return repo.findAll();}
 public Student get(long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found"));}
 public Student create(Student s){s.studentId=null;return repo.save(s);}
 public Student update(long id,Student s){get(id);s.studentId=id;return repo.save(s);}
 public void delete(long id){get(id);repo.deleteById(id);}
 public List<Student> byDepartment(String department){return repo.findByDepartment(department);}
 public List<Student> byName(String name){return repo.findByStudentName(name);}
 public List<Student> above(int marks){return repo.findByMarksGreaterThan(marks);}
}
