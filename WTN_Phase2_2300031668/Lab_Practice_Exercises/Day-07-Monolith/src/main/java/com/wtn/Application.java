/*
 Monolith: Student, Course, Marks and Department share one process and one database.
 Microservices: separately deployed services own their own schemas and communicate over REST/Kafka.
 Monolith is simpler to deploy but modules scale together. Microservices allow isolated
 scaling and deployments, but require discovery, network failure handling and distributed consistency.
 Dependencies: marks reference students and courses; students reference departments and enroll in courses.
*/
package com.wtn;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication

public class Application {
 public static void main(String[] args) {SpringApplication.run(Application.class,args);}
}
