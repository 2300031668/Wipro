package com.wtn;


import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
@Component public class RegistrationConsumer{
 private final NotificationRepository repo;private final ObjectMapper mapper;
 public RegistrationConsumer(NotificationRepository r,ObjectMapper m){repo=r;mapper=m;}
 record Event(Long studentId,String studentName,String email,String eventType){}
 @KafkaListener(topics="student-events") public void receive(String json)throws Exception{
 Event e=mapper.readValue(json,Event.class);if(!"STUDENT_REGISTERED".equals(e.eventType()))return;
 RegistrationNotification n=new RegistrationNotification();n.studentId=e.studentId();n.message="Ready to record marks for "+e.studentName();repo.save(n);System.out.println(n.message);}
}
