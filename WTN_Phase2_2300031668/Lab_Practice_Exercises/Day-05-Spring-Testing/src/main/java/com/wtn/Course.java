package com.wtn;


import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.*;
@Entity public class Course{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long courseId;
 @NotBlank public String courseName;
 @NotBlank public String code;
 @ManyToMany(mappedBy="courses") @JsonIgnore public Set<Student> students=new HashSet<>();
}
