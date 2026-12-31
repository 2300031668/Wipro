package com.wtn;


import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController @RequestMapping("/students")
public class StudentController {
    private final Map<Long,Student> students=new ConcurrentHashMap<>();
    private final AtomicLong sequence=new AtomicLong();
    @GetMapping public List<Student> all(){return students.values().stream().sorted(Comparator.comparing(Student::studentId)).toList();}
    @GetMapping("/{id}") public Student get(@PathVariable long id){Student s=students.get(id);if(s==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found");return s;}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Student create(@Valid @RequestBody Student s){
        long id=sequence.incrementAndGet(); Student saved=new Student(id,s.studentName(),s.department(),s.email(),s.marks());students.put(id,saved);return saved;
    }
    @PutMapping("/{id}") public Student update(@PathVariable long id,@Valid @RequestBody Student s){
        return students.compute(id,(key,current)->{if(current==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found");return new Student(id,s.studentName(),s.department(),s.email(),s.marks());});
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable long id){if(students.remove(id)==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found");}
}
