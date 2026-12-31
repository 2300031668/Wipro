/* Code review of StudentService (GenAI exercise).
   1. Constructor injection keeps dependencies testable.
   2. Retain application validation plus database unique constraints.
   3. Use DTOs instead of exposing persistence entities externally.
   4. To make Kafka and database changes atomic, use a transactional outbox.
   5. Add timeout, retry and dead-letter handling; do not expose sensitive data in errors.
   Debugging duplicate email (DataIntegrityViolationException): inspect root cause,
   verify the unique index, query the email, return HTTP 409 and test duplicate creates.
*/
package com.wtn;


import org.springframework.stereotype.Service;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.*;
@Service public class StudentService{
 private final StudentRepository repo;private final KafkaTemplate<String,StudentEvent> kafka;
 public StudentService(StudentRepository repo,KafkaTemplate<String,StudentEvent> kafka){this.repo=repo;this.kafka=kafka;}
 public List<Student> all(String search){return search==null?repo.findAll():repo.findByStudentNameContainingIgnoreCase(search);}
 public Student get(long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found"));}
 public Student create(Student s){s.studentId=null;check(s,null);Student saved=repo.save(s);
 kafka.send("student-events",saved.studentId.toString(),new StudentEvent(saved.studentId,saved.studentName,saved.email,"STUDENT_REGISTERED")).whenComplete((result,error)->{if(error!=null)System.err.println("Student event delivery failed: "+error.getMessage());});
 return saved;}
 public Student update(long id,Student s){get(id);check(s,id);s.studentId=id;return repo.save(s);}
 public void delete(long id){repo.delete(get(id));}
 private void check(Student s,Long id){repo.findByEmailIgnoreCase(s.email).filter(x->!Objects.equals(x.studentId,id)).ifPresent(x->{throw new ResponseStatusException(HttpStatus.CONFLICT,"Duplicate email");});}
}
