package com.wtn;

import jakarta.persistence.*;import jakarta.validation.constraints.*;
 @Entity @Table(name="courses") public class Course{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long courseId;
 @NotBlank public String courseName; @NotBlank @Column(unique=true) public String code; @NotNull @Min(1) @Max(10) public Integer credits;
 }