package com.wtn;


import jakarta.validation.Valid;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import io.swagger.v3.oas.annotations.Operation;
@RestController @RequestMapping("/students") public class StudentController{
 private final StudentService service;private final CourseLookup lookup;
 public StudentController(StudentService s,CourseLookup l){service=s;lookup=l;}
 @GetMapping @Operation(summary="List or search students") public List<Student> all(@RequestParam(required=false) String search){return service.all(search);}
 @GetMapping("/{id}") public Student get(@PathVariable long id){return service.get(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Student create(@Valid @RequestBody Student s){return service.create(s);}
 @PutMapping("/{id}") public Student update(@PathVariable long id,@Valid @RequestBody Student s){return service.update(id,s);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable long id){service.delete(id);}
 @GetMapping("/{id}/course-options") public Map<String,Object> courseOptions(@PathVariable long id,@RequestHeader("Authorization") String token){service.get(id);return lookup.lookup(token);}
}
