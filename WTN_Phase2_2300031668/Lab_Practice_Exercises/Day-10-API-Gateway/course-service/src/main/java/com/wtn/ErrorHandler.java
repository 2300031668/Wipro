package com.wtn;


import java.util.*;import org.springframework.web.bind.annotation.*;import org.springframework.web.bind.MethodArgumentNotValidException;import org.springframework.http.*;import org.springframework.dao.DataIntegrityViolationException;
@RestControllerAdvice public class ErrorHandler{
@ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<?> validation(MethodArgumentNotValidException e){Map<String,String> errors=new LinkedHashMap<>();e.getBindingResult().getFieldErrors().forEach(f->errors.put(f.getField(),f.getDefaultMessage()));return ResponseEntity.badRequest().body(Map.of("message","Validation failed","errors",errors));}
@ExceptionHandler(DataIntegrityViolationException.class) public ResponseEntity<?> conflict(){return ResponseEntity.status(409).body(Map.of("message","Duplicate or invalid record"));}
}
