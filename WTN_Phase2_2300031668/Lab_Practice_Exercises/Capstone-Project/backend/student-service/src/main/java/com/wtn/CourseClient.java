package com.wtn;


import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@FeignClient(name="course-service") public interface CourseClient{
 @GetMapping("/courses") List<Map<String,Object>> courses(@RequestHeader("Authorization") String token);
}
