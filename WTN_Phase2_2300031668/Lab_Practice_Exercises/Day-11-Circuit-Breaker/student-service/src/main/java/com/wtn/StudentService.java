package com.wtn;


import org.springframework.stereotype.Service;

import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.*;
@Service public class StudentService{
 private final StudentRepository repo;
 public StudentService(StudentRepository repo){this.repo=repo;}
 public List<Student> all(String search){return search==null?repo.findAll():repo.findByStudentNameContainingIgnoreCase(search);}
 public Student get(long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found"));}
 public Student create(Student s){s.studentId=null;check(s,null);Student saved=repo.save(s);
 return saved;}
 public Student update(long id,Student s){get(id);check(s,id);s.studentId=id;return repo.save(s);}
 public void delete(long id){repo.delete(get(id));}
 private void check(Student s,Long id){repo.findByEmailIgnoreCase(s.email).filter(x->!Objects.equals(x.studentId,id)).ifPresent(x->{throw new ResponseStatusException(HttpStatus.CONFLICT,"Duplicate email");});}
}
