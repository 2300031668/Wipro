package com.wtn;


import java.util.*;import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/marks/notifications") public class NotificationController{
 private final NotificationRepository repo;public NotificationController(NotificationRepository r){repo=r;}
 @GetMapping public List<RegistrationNotification> all(){return repo.findAll();}
}
