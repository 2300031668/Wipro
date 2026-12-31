package com.wtn;

import jakarta.persistence.*;import jakarta.validation.constraints.*;
 @Entity @Table(name="marks") public class Mark{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long markId;
 @NotNull @Positive public Long studentId; @NotNull @Positive public Long courseId; @NotNull @Min(0) @Max(100) public Integer score;
 }