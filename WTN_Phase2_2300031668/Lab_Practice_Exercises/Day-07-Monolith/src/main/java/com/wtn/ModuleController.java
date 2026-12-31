package com.wtn;


import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import java.util.*;
@RestController public class ModuleController{
 private final CourseRepository courses; private final DepartmentRepository departments; private final StudentRepository students; private final MarkRepository marks;
 public ModuleController(CourseRepository c,DepartmentRepository d,StudentRepository s,MarkRepository m){courses=c;departments=d;students=s;marks=m;}
 @GetMapping("/courses") public List<Course> courses(){return courses.findAll();}
 @PostMapping("/courses") @ResponseStatus(HttpStatus.CREATED) public Course course(@Valid @RequestBody Course c){c.courseId=null;return courses.save(c);}
 @GetMapping("/departments") public List<Department> departments(){return departments.findAll();}
 @PostMapping("/departments") public Department department(@RequestBody Department d){return departments.save(d);}
 @GetMapping("/marks") public List<Mark> marks(){return marks.findAll();}
 @PostMapping("/marks") public Mark mark(@Valid @RequestBody Mark m){m.markId=null;m.student=students.findById(m.student.studentId).orElseThrow(()->new StudentNotFoundException("Student missing"));m.course=courses.findById(m.course.courseId).orElseThrow(()->new StudentNotFoundException("Course missing"));return marks.save(m);}

 @DeleteMapping("/marks/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void deleteMark(@PathVariable long id){marks.deleteById(id);}
}
