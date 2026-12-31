package com.wtn;


import java.util.*;import org.springframework.stereotype.Service;import org.springframework.web.server.ResponseStatusException;import org.springframework.http.HttpStatus;
@Service public class MarkService{
private final MarkRepository repo;public MarkService(MarkRepository r){repo=r;}
public List<Mark> all(){return repo.findAll();}
public Mark get(long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Mark not found"));}
public Mark create(Mark x){x.markId=null;return repo.save(x);}
public Mark update(long id,Mark x){get(id);x.markId=id;return repo.save(x);}
public void delete(long id){repo.delete(get(id));}
}