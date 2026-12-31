package com.wtn;


import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.*;
@Entity public class Department{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(unique=true,nullable=false) public String name;
 @OneToMany(mappedBy="departmentRecord") @JsonIgnore public List<Student> students=new ArrayList<>();
}
