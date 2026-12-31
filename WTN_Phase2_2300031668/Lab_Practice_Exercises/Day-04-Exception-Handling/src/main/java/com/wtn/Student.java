package com.wtn;


import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity @Table(name="students")
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long studentId;
 @NotBlank public String studentName;
 @NotBlank public String department;
 @Email @NotBlank @Column(unique=true) public String email;
 @NotNull @Min(0) @Max(100) public Integer marks;
}
