package com.wtn;


import jakarta.persistence.*;
@Entity public class Address{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String street; public String city; public String postalCode;
}
