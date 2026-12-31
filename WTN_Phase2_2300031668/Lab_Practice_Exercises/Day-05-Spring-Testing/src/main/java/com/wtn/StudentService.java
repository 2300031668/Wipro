package com.wtn;


import java.util.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.*;
@Service @Transactional
public class StudentService{
 private final StudentRepository repository; private final DepartmentRepository departments; private final CourseRepository courses;
 public StudentService(StudentRepository repository,DepartmentRepository departments,CourseRepository courses){this.repository=repository;this.departments=departments;this.courses=courses;}
 public List<Student> findAll(){return repository.findAll();}
 public Student findById(long id){return repository.findById(id).orElseThrow(()->new StudentNotFoundException("Student "+id+" not found"));}
 public Student create(Student s){s.studentId=null;validate(s,null);attachDepartment(s);s.courses=new HashSet<>();return repository.save(s);}
 public Student update(long id,Student input){Student s=findById(id);validate(input,id);s.studentName=input.studentName;s.email=input.email;s.department=input.department;s.marks=input.marks;s.address=input.address;attachDepartment(s);return repository.save(s);}
 public void delete(long id){findById(id);repository.deleteById(id);}
 public Student enroll(long id,long courseId){Student s=findById(id);s.courses.add(courses.findById(courseId).orElseThrow(()->new StudentNotFoundException("Course not found")));return repository.save(s);}
 public Page<Student> page(int page,int size,String sort,String direction,String department){
 if(!Set.of("studentName","marks","studentId").contains(sort)||page<0||size<1||size>100) throw new IllegalArgumentException("Invalid pagination");
 Pageable p=PageRequest.of(page,size,Sort.by(Sort.Direction.fromString(direction),sort));
 return department==null?repository.findAll(p):repository.findByDepartmentIgnoreCase(department,p);}
 public List<Student> byDepartment(String d){return repository.findByDepartment(d);}
 public List<Student> byName(String n){return repository.findByStudentName(n);}
 public List<Student> above(int m){return repository.findByMarksGreaterThan(m);}
 public List<Student> achievers(String d,int m){return repository.highAchievers(d,m);}
 private void validate(Student s,Long id){
 if(s.marks==null||s.marks<0||s.marks>100)throw new InvalidMarksException("Marks must be 0 through 100");
 repository.findByEmailIgnoreCase(s.email).filter(other->!Objects.equals(other.studentId,id)).ifPresent(other->{throw new DuplicateStudentException("Email already registered");});}
 private void attachDepartment(Student s){s.departmentRecord=departments.findByNameIgnoreCase(s.department).orElseGet(()->{Department d=new Department();d.name=s.department;return departments.save(d);});}
}
