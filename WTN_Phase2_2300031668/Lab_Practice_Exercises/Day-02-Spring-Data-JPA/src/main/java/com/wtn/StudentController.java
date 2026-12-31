package com.wtn;


import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import java.util.List;
@RestController @RequestMapping("/students") @CrossOrigin(origins={"http://localhost:5173","http://localhost:4200"})
public class StudentController {
 private final StudentService service;
 public StudentController(StudentService service){this.service=service;}
 @GetMapping public List<Student> all(){return service.all();}
 @GetMapping("/{id}") public Student get(@PathVariable long id){return service.get(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Student create(@Valid @RequestBody Student s){return service.create(s);}
 @PutMapping("/{id}") public Student update(@PathVariable long id,@Valid @RequestBody Student s){return service.update(id,s);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable long id){service.delete(id);}
 @GetMapping("/department/{d}") public List<Student> department(@PathVariable String d){return service.byDepartment(d);}
 @GetMapping("/name/{name}") public List<Student> name(@PathVariable String name){return service.byName(name);}
 @GetMapping("/marks-above/{marks}") public List<Student> marks(@PathVariable int marks){return service.above(marks);}
}
