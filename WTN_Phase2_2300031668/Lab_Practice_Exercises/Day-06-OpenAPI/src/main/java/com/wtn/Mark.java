package com.wtn;


import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity public class Mark{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long markId;
 @ManyToOne(optional=false) public Student student;
 @ManyToOne(optional=false) public Course course;
 @NotNull @Min(0) @Max(100) public Integer score;
}
