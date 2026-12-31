package com.wtn;


import org.springframework.web.bind.annotation.*;import org.springframework.http.HttpStatus;import jakarta.validation.Valid;import java.util.*;
@RestController @RequestMapping("/marks") public class MarkController{
private final MarkService service;public MarkController(MarkService s){service=s;}
@GetMapping public List<Mark> all(){return service.all();}
@GetMapping("/{id}") public Mark get(@PathVariable long id){return service.get(id);}
@PostMapping @ResponseStatus(HttpStatus.CREATED) public Mark create(@Valid @RequestBody Mark x){return service.create(x);}
@PutMapping("/{id}") public Mark update(@PathVariable long id,@Valid @RequestBody Mark x){return service.update(id,x);}
@DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable long id){service.delete(id);}
}