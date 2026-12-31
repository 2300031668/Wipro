package com.wtn;


import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;
import java.util.*;
@Service public class CourseLookup{
 private final CourseClient client;public CourseLookup(CourseClient c){client=c;}
 @CircuitBreaker(name="courses",fallbackMethod="fallback") public Map<String,Object> lookup(String token){return Map.of("available",true,"courses",client.courses(token));}
 public Map<String,Object> fallback(String token,Throwable t){return Map.of("available",false,"courses",List.of(),"message","Course service temporarily unavailable");}
}
