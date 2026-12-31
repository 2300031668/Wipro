package com.wtn;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Import;import org.springframework.cloud.openfeign.EnableFeignClients;
@SpringBootApplication
@Import(SecurityConfig.class) @EnableFeignClients
public class Application {
 public static void main(String[] args) {SpringApplication.run(Application.class,args);}
}
