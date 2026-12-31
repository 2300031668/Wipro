package com.wtn;


import java.util.*;import org.springframework.stereotype.Service;import org.springframework.web.server.ResponseStatusException;import org.springframework.http.HttpStatus;
@Service public class CourseService{
private final CourseRepository repo;public CourseService(CourseRepository r){repo=r;}
public List<Course> all(){return repo.findAll();}
public Course get(long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Course not found"));}
public Course create(Course x){x.courseId=null;return repo.save(x);}
public Course update(long id,Course x){get(id);x.courseId=id;return repo.save(x);}
public void delete(long id){repo.delete(get(id));}
}