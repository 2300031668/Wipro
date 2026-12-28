import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.stream.*;
import com.sun.net.httpserver.*;
import static java.nio.charset.StandardCharsets.UTF_8;

// Only the gateway accepts browser requests. Identity, role and course scope
// are reconstructed on every call, never taken from browser-supplied flags.
class Gateway extends Core implements HttpHandler {
    static String quote(String v){
        StringBuilder out=new StringBuilder("\"");
        for(char c:v.toCharArray()){
            if(c=='"'||c=='\\')out.append('\\').append(c);
            else if(c<32)out.append(String.format("\\u%04x",(int)c));
            else out.append(c);
        }
        return out.append('"').toString();
    }
    static String json(Object o){
        if(o instanceof Map<?,?> m)return m.entrySet().stream().map(e->quote(e.getKey().toString())+":"+json(e.getValue())).collect(Collectors.joining(",","{","}"));
        if(o instanceof List<?> l)return l.stream().map(Gateway::json).collect(Collectors.joining(",","[","]"));
        return quote(o.toString());
    }
    static Row token(HttpExchange x){
        String cookies=Objects.toString(x.getRequestHeaders().getFirst("Cookie"),"");
        for(String s:cookies.split(";"))if(s.strip().startsWith("orbit="))return new Row("token",s.strip().substring(6));
        return new Row();
    }
    // Render terminates TLS. The access key gates the entire evaluation
    // environment, including the demo accounts, scripts and uploaded files.
    private boolean allowHosted(HttpExchange x)throws IOException{
        if(x.getRequestURI().getPath().equals("/healthz") && x.getRequestMethod().equals("GET")){
            send(x,200,"text/plain","ready");
            return false;
        }
        String expected="Basic "+Base64.getEncoder().encodeToString(("evaluator:"+access).getBytes(UTF_8));
        String supplied=Objects.toString(x.getRequestHeaders().getFirst("Authorization"),"");
        if(java.security.MessageDigest.isEqual(expected.getBytes(UTF_8),supplied.getBytes(UTF_8)))return true;
        x.getResponseHeaders().set("WWW-Authenticate","Basic realm=\"Orbit evaluation\"");
        send(x,401,"text/plain","Evaluator credentials required");
        return false;
    }
    public void handle(HttpExchange x)throws IOException{
        try(x){
            var h=x.getResponseHeaders();
            h.set("X-Content-Type-Options","nosniff");
            h.set("Cache-Control","no-store");
            h.set("Content-Security-Policy","default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'");
            try{
                String host=x.getRequestHeaders().getFirst("Host");
                if(hosted && !allowHosted(x))return;
                check(hosted||("127.0.0.1:"+base).equals(host)||("localhost:"+base).equals(host),"Use the local Orbit URL");
                String path=x.getRequestURI().getPath();
                if(Set.of("/","/app.js","/style.css").contains(path)){
                    try(var in=getClass().getResourceAsStream(path.equals("/")?"/index.html":path)){
                        send(x,200,path.equals("/")?"text/html":path.endsWith("js")?"text/javascript":"text/css",new String(in.readAllBytes(),UTF_8));
                    }return;
                }
                if(path.equals("/file")){
                    Row me=user(x);
                    Row q=Row.parse(Objects.toString(x.getRequestURI().getRawQuery(),"")).pick("file cid");
                    Row c=get(3,"find",q),f=get(5,"file",q);
                    if(!manager(me,c)){
                        student(me,c,q);
                        check(f.s("purpose").equals("lesson")||f.s("uid").equals(me.s("id")),"Private submission");
                    }
                    download(x,f);return;
                }
                check(path.startsWith("/api/") && "POST".equals(x.getRequestMethod()) && "1".equals(x.getRequestHeaders().getFirst("X-Orbit")),"Unknown request");
                String op=path.substring(5);
                Row q;
                if(op.equals("upload"))q=Row.parse(Objects.toString(x.getRequestURI().getRawQuery(),""));
                else {
                    byte[] b=x.getRequestBody().readNBytes(500001);
                    check(b.length<=500000,"Form too large");q=Row.parse(new String(b,UTF_8));
                }
                send(x,200,"application/json",json(route(x,op,q)));
            }catch(IllegalArgumentException e){send(x,400,"application/json",json(new Row("error",e.getMessage())));}
            catch(Exception e){e.printStackTrace();send(x,503,"application/json","{\"error\":\"Service unavailable. Check the Orbit terminal.\"}");}
        }
    }
    Row user(HttpExchange x)throws Exception{return get(2,"active",get(1,"session",token(x)));}
    boolean manager(Row me,Row c){
        return me.s("role").equals("admin") || c.s("owner").equals(me.s("id"));
    }
    void student(Row me,Row c,Row q)throws Exception{
        check(me.s("role").equals("student") && c.s("state").equals("Published"),"Student access required");
        q.put("uid",me.s("id"));get(4,"check",q.pick("uid cid"));
    }
    Object route(HttpExchange x,String op,Row q)throws Exception{
        if(Set.of("login","register","logout").contains(op)){
            Row r=get(1,op,op.equals("logout")?token(x):q.pick("email password name role"));
            x.getResponseHeaders().set("Set-Cookie","orbit="+r.s("token")+(hosted?"; Secure":"")+"; HttpOnly; SameSite=Strict; Path=/; Max-Age="+(op.equals("logout")?0:28800));
            return new Row("ok",true);
        }
        if(op.equals("verify"))return get(7,op,q.pick("code"));
        Row me=user(x);
        String uid=me.s("id"),role=me.s("role");
        boolean admin=role.equals("admin"),learner=role.equals("student");
        q.put("uid",uid);
        if(op.equals("toggle")){
            check(admin,"Administrator access required");
            return get(2,op,new Row("uid",q.s("target")));
        }
        if(op.equals("rename"))return get(2,op,q.pick("uid name"));
        if(op.equals("home"))return home(me);
        String cid=q.s("cid");
        if(op.equals("save") && cid.isEmpty()){
            check(!learner,"Instructor access required");return get(3,op,q);
        }
        Row c=get(3,"find",q.pick("cid"));
        boolean manage=manager(me,c);
        q.put("manager",""+manage);
        if(op.equals("enroll")){
            check(learner && c.s("state").equals("Published"),"Enrollment unavailable");
            return get(4,op,q.pick("cid uid"));
        }
        if(!manage)student(me,c,q);
        if(op.equals("detail")){
            Row scope=q.pick("cid uid manager");
            return Map.of("lessons",call(5,"list",scope),"items",call(6,"items",scope),"results",call(6,"results",scope));
        }
        if(op.equals("upload"))return upload(x,q,manage);
        if(Set.of("add","submit").contains(op)){
            q.remove("filename");q.remove("type");
            if(!q.s("file").isEmpty()){
                Row f=get(5,"file",q.pick("cid file"));
                check(f.s("uid").equals(uid)&&f.s("purpose").equals(manage?"lesson":"submission"),"Invalid attachment");
                q.putAll(f.pick("filename type"));
            }
        }
        if(manage)return switch(op){
            case "save" -> get(3,op,q);
            case "add" -> get(5,op,q);
            case "addTask","addQuiz","grade" -> get(6,op,q);
            default -> throw new IllegalArgumentException("Student access required");
        };
        return switch(op){
            case "finish" -> get(4,op,q);
            case "review" -> get(3,op,q);
            case "submit","attempt" -> get(6,op,q);
            case "issue" -> get(7,op,q.pick("uid cid").plus(new Row("name",me.s("name"),"title",c.s("title"))));
            default -> throw new IllegalArgumentException("Instructor access required");
        };
    }
    Object home(Row me)throws Exception{
        String role=me.s("role"),uid=me.s("id");
        boolean admin=role.equals("admin"),student=role.equals("student");
        List<Row> courses=call(3,"list",new Row()).stream().filter(c->admin||(student?c.s("state").equals("Published"):c.s("owner").equals(uid))).toList();
        Set<String> ids=courses.stream().map(c->c.s("id")).collect(Collectors.toSet());
        List<Row> enrollments=new ArrayList<>();
        Set<String> visible=new HashSet<>();
        visible.add(uid);
        for(Row c:courses)visible.add(c.s("owner"));
        for(Row e:call(4,"list",student?new Row("uid",uid):new Row())){
            if(!ids.contains(e.s("cid")))continue;
            visible.add(e.s("uid"));
            enrollments.add(get(4,"progress",e.pick("uid cid")));
        }
        var reviews=call(3,"reviews",new Row()).stream().filter(r->ids.contains(r.s("cid"))).toList();
        for(Row r:reviews)visible.add(r.s("uid"));
        var people=call(2,"all",new Row()).stream().filter(r->admin||visible.contains(r.s("id"))).map(r->admin?r:r.pick("name id")).toList();
        return Map.of("me",me,"courses",courses,"people",people,"enrollments",enrollments,"reviews",reviews,"awards",call(7,"list",new Row("uid",uid)));
    }
    Row upload(HttpExchange x,Row q,boolean manage)throws Exception{
        String name=q.need("filename",160).replaceAll("[^a-zA-Z0-9_. -]","_");
        String ext=name.substring(name.lastIndexOf('.')+1).toLowerCase(Locale.ROOT);
        String type=switch(ext){
            case "mp4" -> "video/mp4";
            case "webm" -> "video/webm";
            case "pdf" -> "application/pdf";
            case "txt","java","csv","doc","docx","ppt","pptx" -> "application/octet-stream";
            default -> throw new IllegalArgumentException("Unsupported file format");
        };
        String file=id();Path target=data.resolve(file);
        try(var out=Files.newOutputStream(target,StandardOpenOption.CREATE_NEW)){
            byte[] buf=new byte[65536];int size=0,n;
            while((n=x.getRequestBody().read(buf))!=-1){
                size+=n;check(size<=104857600,"Maximum file size is 100 MiB");out.write(buf,0,n);
            }
            check(size>0,"Empty file");
        }catch(Exception ex){Files.deleteIfExists(target);throw ex;}
        return get(5,"upload",q.pick("uid cid").plus(new Row("file",file,"filename",name,"type",type,"purpose",manage?"lesson":"submission")));
    }
    void download(HttpExchange x,Row f)throws IOException{
        try(RandomAccessFile in=new RandomAccessFile(data.resolve(f.s("id")).toFile(),"r")){
            long size=in.length(),start=0,end=size-1;
            var h=x.getResponseHeaders();
            boolean video=f.s("type").startsWith("video");
            h.set("Content-Type",f.s("type"));
            h.set("Content-Disposition",(video?"inline":"attachment")+"; filename=\""+f.s("filename")+"\"");
            h.set("Accept-Ranges","bytes");
            String range=x.getRequestHeaders().getFirst("Range");
            int status=200;
            if(range!=null && range.matches("bytes=[0-9]{1,12}-[0-9]{0,12}")){
                String[] p=range.substring(6).split("-",2);
                start=Long.parseLong(p[0]);if(!p[1].isEmpty())end=Math.min(end,Long.parseLong(p[1]));
                if(start>end){h.set("Content-Range","bytes */"+size);x.sendResponseHeaders(416,-1);return;}
                status=206;h.set("Content-Range","bytes "+start+"-"+end+"/"+size);
            }
            long left=end-start+1;
            if(x.getRequestMethod().equals("HEAD")){h.set("Content-Length",""+left);x.sendResponseHeaders(status,-1);return;}
            x.sendResponseHeaders(status,left);in.seek(start);
            byte[] buf=new byte[65536];
            while(left>0){int n=in.read(buf,0,(int)Math.min(left,buf.length));if(n<0)break;x.getResponseBody().write(buf,0,n);left-=n;}
        }
    }
}
