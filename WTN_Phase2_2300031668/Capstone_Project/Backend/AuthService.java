import java.util.*;
import java.security.*;
import javax.crypto.*;
import javax.crypto.spec.PBEKeySpec;

class AuthService extends Service {
    final Map<String,Row> sessions=new HashMap<>();
    String hash(String pass,String salt)throws Exception{
        var spec=new PBEKeySpec(pass.toCharArray(),salt.getBytes(java.nio.charset.StandardCharsets.UTF_8),310000,256);
        return Base64.getEncoder().encodeToString(SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded());
    }
    void account(String uid,String email,String password)throws Exception{
        String salt=id();
        save(email,"login",new Row("uid",uid,"salt",salt,"hash",hash(password,salt)));
    }
    void seed()throws Exception{
        for(String role:List.of("admin","instructor","student")){
            String email=role+"@orbit.test";
            if(lookup(email)==null)account(role,email,"Orbit123!");
        }
    }
    List<Row> handle(String op,Row q)throws Exception{
        String token=q.s("token");
        long now=System.currentTimeMillis();
        sessions.values().removeIf(r->Long.parseLong(r.s("until"))<=now);
        if(op.equals("logout")){sessions.remove(token);return ok();}
        if(op.equals("session")){
            check(sessions.containsKey(token),"Sign in again");
            return one(sessions.get(token).pick("uid"));
        }
        String email=q.need("email",160).toLowerCase(Locale.ROOT),pass=q.s("password");
        check(email.matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+"),"Enter a valid email");
        check(pass.length()>=8 && pass.length()<=128,"Use 8 to 128 password characters");
        Row a=lookup(email);
        if(op.equals("register")){
            check(a==null,"That email is already registered");
            String uid=id();
            get(2,"create",q.pick("name role").plus(new Row("email",email,"uid",uid)));
            account(uid,email,pass);
        } else {
            check(op.equals("login") && a!=null && MessageDigest.isEqual(hash(pass,a.s("salt")).getBytes(),a.s("hash").getBytes()),"Incorrect email or password");
        }
        String uid=find(email).s("uid");
        get(2,"active",new Row("uid",uid));
        token=id()+id();
        sessions.put(token,new Row("uid",uid,"until",now+28800000));
        return one(new Row("token",token));
    }
}
