package com.wtn;


import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;
import java.util.*;
@Service public class CourseLookup{
 private final CourseClient client;public CourseLookup(CourseClient c){client=c;}
 @CircuitBreaker(name="courses",fallbackMethod="fallback") public Map<String,Object> lookup(){return Map.of("available",true,"courses",client.courses());}
 public Map<String,Object> fallback(Throwable t){return Map.of("available",false,"courses",List.of(),"message","Course service temporarily unavailable");}
}
