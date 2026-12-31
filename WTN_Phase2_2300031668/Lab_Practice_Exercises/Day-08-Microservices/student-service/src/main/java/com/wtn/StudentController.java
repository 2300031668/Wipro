package com.wtn;


import jakarta.validation.Valid;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import io.swagger.v3.oas.annotations.Operation;
@RestController @RequestMapping("/students") public class StudentController{
 private final StudentService service;
 public StudentController(StudentService s){service=s;}
 @GetMapping @Operation(summary="List or search students") public List<Student> all(@RequestParam(required=false) String search){return service.all(search);}
 @GetMapping("/{id}") public Student get(@PathVariable long id){return service.get(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Student create(@Valid @RequestBody Student s){return service.create(s);}
 @PutMapping("/{id}") public Student update(@PathVariable long id,@Valid @RequestBody Student s){return service.update(id,s);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable long id){service.delete(id);}
}
