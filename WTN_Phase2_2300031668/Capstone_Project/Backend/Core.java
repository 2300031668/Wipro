import java.io.*;
import java.net.*;
import java.net.http.*;
import java.nio.file.*;
import java.time.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.stream.*;
import com.sun.net.httpserver.*;
import static java.nio.charset.StandardCharsets.UTF_8;

// Records use the same lossless form encoding on disk and on private HTTP links.
class Row extends LinkedHashMap<String,String> {
    Row(Object... fields) {
        for(int i=0;i<fields.length;i+=2) put(fields[i].toString(),String.valueOf(fields[i+1]));
    }
    String s(String k){ return getOrDefault(k,""); }
    String need(String k,int max){
        String v=s(k).strip();
        Core.check(!v.isBlank() && v.length()<=max && !v.contains("\0"),"Invalid "+k+" (1–"+max+" characters)");
        return v;
    }
    int number(String k,int min,int max){
        try { int n=Integer.parseInt(s(k)); if(n>=min && n<=max)return n; }
        catch(NumberFormatException ignored){}
        throw new IllegalArgumentException("Expected "+k+" between "+min+" and "+max);
    }
    Row pick(String keys){
        Row r=new Row();
        for(String k:keys.split(" "))if(containsKey(k))r.put(k,s(k));
        return r;
    }
    Row plus(Row other){ Row r=new Row(); r.putAll(this);r.putAll(other);return r; }
    String encode(){return entrySet().stream().map(e->URLEncoder.encode(e.getKey(),UTF_8)+"="+URLEncoder.encode(e.getValue(),UTF_8)).collect(Collectors.joining("&"));}
    static Row parse(String line){
        Row r=new Row();
        for(String p:line.split("&")){
            int i=p.indexOf('=');
            if(i>0) r.put(URLDecoder.decode(p.substring(0,i),UTF_8),URLDecoder.decode(p.substring(i+1),UTF_8));
        }
        return r;
    }
}
abstract class Core {
    static int base;
    static final boolean hosted="1".equals(System.getenv("ORBIT_HOSTED"));
    static final String access=System.getenv("ORBIT_ACCESS_KEY");
    static String secret;
    static final String[] names={"Gateway","AuthService","UserService","CourseService","EnrollmentService","ContentService","AssessmentService","CertificateService"};
    static final Path data=Path.of("data");
    static final HttpClient client=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(4)).build();
    static String id(){return UUID.randomUUID().toString();}
    static String today(){return LocalDate.now().toString();}
    static void check(boolean ok,String why){if(!ok)throw new IllegalArgumentException(why);}
    static List<Row> one(Row r){return List.of(r);}
    static List<Row> ok(){return one(new Row("ok",true));}
    static List<Row> call(int port,String op,Row r)throws Exception{
        HttpRequest req=HttpRequest.newBuilder(URI.create("http://127.0.0.1:"+(base+port)+"/"+op))
            .header("X-Key",secret).timeout(Duration.ofSeconds(25))
            .POST(HttpRequest.BodyPublishers.ofString(r.encode())).build();
        var res=client.send(req,HttpResponse.BodyHandlers.ofString());
        if(res.statusCode()==400)throw new IllegalArgumentException(res.body());
        if(res.statusCode()!=200)throw new IOException(names[port]+" unavailable");
        return res.body().lines().map(Row::parse).toList();
    }
    static Row get(int port,String op,Row r)throws Exception{return call(port,op,r).get(0);}
    static void send(HttpExchange x,int status,String type,String body)throws IOException{
        byte[] b=body.getBytes(UTF_8);
        x.getResponseHeaders().set("Content-Type",type+"; charset=utf-8");
        x.sendResponseHeaders(status,b.length==0?-1:b.length);
        if(b.length>0)x.getResponseBody().write(b);
    }
    static HttpServer server(int n,HttpHandler h)throws IOException{
        HttpServer s=HttpServer.create(new InetSocketAddress(n==0 && hosted?"0.0.0.0":"127.0.0.1",base+n),40);
        s.createContext("/",h);
        s.setExecutor(Executors.newFixedThreadPool(12));
        s.start();return s;
    }
}
abstract class Service extends Core {
    private Path file;
    private Map<String,Row> db=new LinkedHashMap<>();
    Stream<Row> rows(String kind){return db.values().stream().filter(r->r.s("kind").equals(kind));}
    Stream<Row> course(String kind,Row q){return rows(kind).filter(r->r.s("cid").equals(q.s("cid")));}
    Row find(String key){
        Row r=db.get(key);check(r!=null,"Record not found");return r;
    }
    Row lookup(String key){return db.get(key);}
    Row save(String key,String kind,Row value)throws IOException{
        Row r=value.plus(new Row("id",key,"kind",kind));
        Map<String,Row> next=new LinkedHashMap<>(db);
        next.put(key,r);
        Path tmp=file.resolveSibling(file.getFileName()+".tmp");
        Files.write(tmp,next.values().stream().map(Row::encode).toList(),UTF_8);
        Files.move(tmp,file,StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);
        db=next;return r;
    }
    abstract List<Row> handle(String op,Row q)throws Exception;
    void seed()throws Exception{}
    void startListener(int n)throws Exception{
        file=data.resolve(names[n]+".db");
        if(Files.exists(file))for(String line:Files.readAllLines(file)){
            Row r=Row.parse(line);db.put(r.need("id",500),r);
        }
        seed();
        server(n,x->{
            try(x){
                if(!secret.equals(x.getRequestHeaders().getFirst("X-Key"))){send(x,403,"text/plain","Denied");return;}
                try {
                    String op=x.getRequestURI().getPath().substring(1);
                    Row q=Row.parse(new String(x.getRequestBody().readAllBytes(),UTF_8));
                    List<Row> result;
                    synchronized(this){result=op.equals("health")?ok():handle(op,q);}
                    send(x,200,"text/plain",result.stream().map(Row::encode).collect(Collectors.joining("\n")));
                }catch(IllegalArgumentException e){send(x,400,"text/plain",e.getMessage());}
                catch(Exception e){e.printStackTrace();send(x,500,"text/plain","Service failed");}
            }
        });
        System.out.println(names[n]+" ready");
    }
    void run(int n)throws Exception{
        startListener(n);
        System.in.read(); // Parent closes the control pipe on exit.
        System.exit(0);
    }
}
