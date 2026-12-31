package com.wtn;


import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import org.springframework.data.domain.Page;
import io.swagger.v3.oas.annotations.*;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import java.util.*;
@RestController @RequestMapping("/students")
@CrossOrigin(origins={"http://localhost:5173","http://localhost:4200"})
public class StudentController{
 private final StudentService service;
 public StudentController(StudentService service){this.service=service;}
 @GetMapping @Operation(summary="List all students") @ApiResponse(responseCode="200",description="Student records") public List<Student> all(){return service.findAll();}
 @GetMapping("/{id}") @Operation(summary="Find one student") @ApiResponse(responseCode="404",description="Student not found") public Student get(@PathVariable long id){return service.findById(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) @Operation(summary="Register student") @ApiResponse(responseCode="201",description="Created") @ApiResponse(responseCode="400",description="Invalid data") @ApiResponse(responseCode="409",description="Duplicate email") public Student create(@Valid @RequestBody Student s){return service.create(s);}
 @PutMapping("/{id}") @Operation(summary="Update student") @ApiResponse(responseCode="404",description="Student not found") public Student update(@PathVariable long id,@Valid @RequestBody Student s){return service.update(id,s);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) @Operation(summary="Delete student") @ApiResponse(responseCode="204",description="Deleted") public void delete(@PathVariable long id){service.delete(id);}
 @GetMapping("/page") @Operation(summary="Paginate, sort and filter students") public Page<Student> page(@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="10") int size,@RequestParam(defaultValue="studentName") String sort,@RequestParam(defaultValue="ASC") String direction,@RequestParam(required=false) String department){return service.page(page,size,sort,direction,department);}
 @GetMapping("/department/{department}") public List<Student> department(@PathVariable String department){return service.byDepartment(department);}
 @GetMapping("/name/{name}") public List<Student> name(@PathVariable String name){return service.byName(name);}
 @GetMapping("/marks-above/{marks}") public List<Student> above(@PathVariable int marks){return service.above(marks);}
 @GetMapping("/achievers") public List<Student> achievers(@RequestParam String department,@RequestParam int minimum){return service.achievers(department,minimum);}
 @PostMapping("/{id}/courses/{courseId}") public Student enroll(@PathVariable long id,@PathVariable long courseId){return service.enroll(id,courseId);}
}
