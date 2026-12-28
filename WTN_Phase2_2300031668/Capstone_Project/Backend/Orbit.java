import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import static java.nio.charset.StandardCharsets.UTF_8;

public class Orbit extends Core {
    static Service create(int n){
        return switch(n){
            case 1 -> new AuthService();
            case 2 -> new UserService();
            case 3 -> new CourseService();
            case 4 -> new EnrollmentService();
            case 5 -> new ContentService();
            case 6 -> new AssessmentService();
            case 7 -> new CertificateService();
            default -> throw new IllegalArgumentException();
        };
    }
    public static void main(String[] args)throws Exception{
        if(args.length>0 && args[0].equals("worker")){
            int n=Integer.parseInt(args[1]);
            base=Integer.parseInt(args[2]);
            secret=new BufferedReader(new InputStreamReader(System.in,UTF_8)).readLine();
            create(n).run(n);return;
        }
        base=hosted?Integer.parseInt(System.getenv().getOrDefault("PORT","10000")):
            (args.length==0?8080:Integer.parseInt(args[0]));
        if(hosted)check(access!=null && access.matches("[!-~]{20,128}"),"Set ORBIT_ACCESS_KEY to 20–128 printable ASCII characters without spaces.");
        check(base>=1024 && base<=65528,"Choose port 1024–65528");
        Files.createDirectories(data);
        var lock=java.nio.channels.FileChannel.open(data.resolve("orbit.lock"),StandardOpenOption.CREATE,StandardOpenOption.WRITE);
        check(lock.tryLock()!=null,"Orbit is already using this data directory");
        secret=id()+id();
        var workers=new CopyOnWriteArrayList<Process>();
        Runtime.getRuntime().addShutdownHook(new Thread(()->{
            workers.forEach(Process::destroy);
            for(Process p:workers)try{if(!p.waitFor(2,TimeUnit.SECONDS))p.destroyForcibly();}catch(Exception ignored){}
            try{lock.close();}catch(Exception ignored){}
        }));
        for(int i=1;i<=7;i++){
            // The compact hosting profile retains private HTTP service boundaries
            // while sharing the memory budget of one JVM.
            if(hosted){create(i).startListener(i);continue;}
            Process p=new ProcessBuilder(Path.of(System.getProperty("java.home"),"bin",File.separatorChar==92?"java.exe":"java").toString(),
                "-Dsun.net.httpserver.nodelay=true","-Xms8m","-Xmx128m","-XX:+UseSerialGC","-cp",System.getProperty("java.class.path"),"Orbit","worker",""+i,""+base)
                .redirectError(ProcessBuilder.Redirect.INHERIT).redirectOutput(ProcessBuilder.Redirect.INHERIT).start();
            workers.add(p);p.getOutputStream().write((secret+"\n").getBytes(UTF_8));p.getOutputStream().flush();
        }
        for(int i=1;i<=7;i++)for(int retry=0;;retry++){
            try{get(i,"health",new Row());break;}
            catch(Exception ex){if(retry>=200||(!hosted&&!workers.get(i-1).isAlive()))throw new IOException("Cannot start "+names[i]+". Check ports "+base+" through "+(base+7),ex);Thread.sleep(150);}
        }
        server(0,new Gateway());
        if(hosted){
            System.out.println("Orbit LMS is ready on port "+base);
            return;
        }
        String url="http://127.0.0.1:"+base;
        System.out.println("\nOrbit LMS is ready at "+url+"  |  Ctrl+C to stop");
        if(!"1".equals(System.getenv("ORBIT_NO_BROWSER")))try{
            if(java.awt.Desktop.isDesktopSupported())java.awt.Desktop.getDesktop().browse(java.net.URI.create(url));
        }catch(Exception ignored){}
        while(workers.stream().allMatch(Process::isAlive))Thread.sleep(2000);
        System.err.println("A service stopped. Restart Orbit.");System.exit(1);
    }
}
