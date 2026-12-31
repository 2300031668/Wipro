package com.wtn;


import jakarta.persistence.*;
@Entity @Table(name="registration_notifications") public class RegistrationNotification{
 @Id public Long studentId;
 public String message;
}
