package com.wtn;


import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.kafka.config.TopicBuilder;
import org.springframework.context.annotation.*;
@Configuration public class KafkaConfig{
 @Bean NewTopic studentEvents(){return TopicBuilder.name("student-events").partitions(1).replicas(1).build();}
}
