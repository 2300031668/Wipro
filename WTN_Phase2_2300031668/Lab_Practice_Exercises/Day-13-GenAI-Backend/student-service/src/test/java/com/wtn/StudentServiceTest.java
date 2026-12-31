package com.wtn;


import org.junit.jupiter.api.*;import org.junit.jupiter.api.extension.ExtendWith;import org.mockito.*;import org.mockito.junit.jupiter.MockitoExtension;import org.springframework.kafka.core.KafkaTemplate;import java.util.*;import java.util.concurrent.CompletableFuture;
import static org.mockito.Mockito.*;import static org.junit.jupiter.api.Assertions.*;
@ExtendWith(MockitoExtension.class) class StudentServiceTest{
 @Mock StudentRepository repo;@Mock KafkaTemplate<String,StudentEvent> kafka;@InjectMocks StudentService service;
 @Test void creationPublishesEvent(){Student s=new Student();s.studentName="Asha";s.email="a@example.com";when(repo.findByEmailIgnoreCase(s.email)).thenReturn(Optional.empty());when(repo.save(s)).thenAnswer(i->{s.studentId=7L;return s;});when(kafka.send(eq("student-events"),eq("7"),any(StudentEvent.class))).thenReturn(CompletableFuture.completedFuture(null));assertEquals(7L,service.create(s).studentId);verify(kafka).send(eq("student-events"),eq("7"),any(StudentEvent.class));}
 @Test void notFound(){when(repo.findById(4L)).thenReturn(Optional.empty());assertThrows(org.springframework.web.server.ResponseStatusException.class,()->service.get(4));}
}
