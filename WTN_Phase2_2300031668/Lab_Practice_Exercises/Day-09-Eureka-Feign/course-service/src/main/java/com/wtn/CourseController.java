package com.wtn;


import org.springframework.web.bind.annotation.*;import org.springframework.http.HttpStatus;import jakarta.validation.Valid;import java.util.*;
@RestController @RequestMapping("/courses") public class CourseController{
private final CourseService service;public CourseController(CourseService s){service=s;}
@GetMapping public List<Course> all(){return service.all();}
@GetMapping("/{id}") public Course get(@PathVariable long id){return service.get(id);}
@PostMapping @ResponseStatus(HttpStatus.CREATED) public Course create(@Valid @RequestBody Course x){return service.create(x);}
@PutMapping("/{id}") public Course update(@PathVariable long id,@Valid @RequestBody Course x){return service.update(id,x);}
@DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable long id){service.delete(id);}
}