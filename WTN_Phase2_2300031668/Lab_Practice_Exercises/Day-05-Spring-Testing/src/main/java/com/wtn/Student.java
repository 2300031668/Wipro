package com.wtn;


import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.*;
@Entity @Table(name="students")
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long studentId;
 @NotBlank public String studentName;
 @NotBlank public String department;
 @NotBlank @Email @Column(unique=true,nullable=false) public String email;
 @NotNull @Min(0) @Max(100) public Integer marks;
 @OneToOne(cascade=CascadeType.ALL, orphanRemoval=true) public Address address;
 @ManyToOne @JsonIgnore public Department departmentRecord;
 @ManyToMany @JoinTable(name="student_courses",joinColumns=@JoinColumn(name="student_id"),inverseJoinColumns=@JoinColumn(name="course_id")) public Set<Course> courses=new HashSet<>();
}
