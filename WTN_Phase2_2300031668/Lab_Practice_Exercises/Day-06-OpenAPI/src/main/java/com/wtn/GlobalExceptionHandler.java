package com.wtn;


import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.http.*;
import org.springframework.dao.DataIntegrityViolationException;
import java.util.*;
@RestControllerAdvice public class GlobalExceptionHandler{
 @ExceptionHandler(StudentNotFoundException.class) public ResponseEntity<?> notFound(Exception e){return response(HttpStatus.NOT_FOUND,e.getMessage());}
 @ExceptionHandler({DuplicateStudentException.class,DataIntegrityViolationException.class}) public ResponseEntity<?> conflict(Exception e){return response(HttpStatus.CONFLICT,"Duplicate or referenced record");}
 @ExceptionHandler({InvalidMarksException.class,IllegalArgumentException.class}) public ResponseEntity<?> invalid(Exception e){return response(HttpStatus.BAD_REQUEST,e.getMessage());}
 @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<?> validation(MethodArgumentNotValidException e){Map<String,String> errors=new LinkedHashMap<>();e.getBindingResult().getFieldErrors().forEach(f->errors.put(f.getField(),f.getDefaultMessage()));return ResponseEntity.badRequest().body(Map.of("message","Validation failed","errors",errors));}
 private ResponseEntity<?> response(HttpStatus status,String message){return ResponseEntity.status(status).body(Map.of("message",message));}
}
