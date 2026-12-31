package com.wtn;


import java.time.Instant;
import java.util.*;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import com.nimbusds.jose.jwk.source.ImmutableSecret;
@RestController @RequestMapping("/auth") public class AuthController{
 private final JwtEncoder encoder;private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();private final Map<String,String> hashes;
 public AuthController(@Value("${JWT_SECRET}") String secret,@Value("${ADMIN_PASSWORD}") String admin,@Value("${FACULTY_PASSWORD}") String faculty,@Value("${STUDENT_PASSWORD}") String student){
 encoder=new NimbusJwtEncoder(new ImmutableSecret<>(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),"HmacSHA256")));
 hashes=Map.of("admin",bcrypt.encode(admin),"faculty",bcrypt.encode(faculty),"student",bcrypt.encode(student));}
 public record Credentials(String username,String password){}
 @PostMapping("/login") public Map<String,Object> login(@RequestBody Credentials credentials){
 String u=credentials.username();if(u==null||credentials.password()==null||!hashes.containsKey(u)||!bcrypt.matches(credentials.password(),hashes.get(u)))throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid credentials");
 Instant now=Instant.now();String role=u.toUpperCase(Locale.ROOT);
 JwtClaimsSet claims=JwtClaimsSet.builder().issuer("wtn-lab").subject(u).issuedAt(now).expiresAt(now.plusSeconds(900)).claim("roles",List.of(role)).build();
 return Map.of("token",encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(),claims)).getTokenValue(),"role",role,"expiresIn",900);}
}
