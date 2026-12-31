package com.wtn;


import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.*;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;
@ExtendWith(MockitoExtension.class) class StudentServiceTest{
 @Mock StudentRepository repository; @Mock DepartmentRepository departments; @Mock CourseRepository courses; @InjectMocks StudentService service;
 Student sample(){Student s=new Student();s.studentId=1L;s.studentName="Asha";s.department="CSE";s.email="asha@example.com";s.marks=85;return s;}
 @Test void creates(){Student s=sample();Department d=new Department();d.name="CSE";when(repository.findByEmailIgnoreCase(s.email)).thenReturn(Optional.empty());when(departments.findByNameIgnoreCase("CSE")).thenReturn(Optional.of(d));when(repository.save(s)).thenReturn(s);assertEquals("Asha",service.create(s).studentName);verify(repository).save(s);}
 @Test void retrieves(){when(repository.findById(1L)).thenReturn(Optional.of(sample()));assertEquals(85,service.findById(1).marks);}
 @Test void notFound(){when(repository.findById(99L)).thenReturn(Optional.empty());assertThrows(StudentNotFoundException.class,()->service.findById(99));}
 @Test void deletes(){Student s=sample();when(repository.findById(1L)).thenReturn(Optional.of(s));service.delete(1);verify(repository).deleteById(1L);}
 @Test void invalidMarks(){Student s=sample();s.marks=101;assertThrows(InvalidMarksException.class,()->service.create(s));}
 @Test void duplicate(){Student s=sample();when(repository.findByEmailIgnoreCase(s.email)).thenReturn(Optional.of(sample()));assertThrows(DuplicateStudentException.class,()->service.create(s));}
}
