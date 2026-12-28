import java.util.*;
import java.nio.file.*;

class ContentService extends Service {
    void seed()throws Exception{
        String[][] lessons={
            {"java","Hello, Java","Save this as Hello.java and run java Hello.java with a JDK installed.\n\nclass Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Orbit!\");\n    }\n}\n\nThe main method is the entry point. println writes a line to the console. Try changing the message."},
            {"java","Types and methods","An int stores a whole number. A method groups statements and can return a result. Add this inside Hello and call doubleIt(4) from main.\n\nstatic int doubleIt(int x) {\n    return x * 2;\n}\n\nPredict the result for 0 and -2, then test it."},
            {"sql","Grouping orders","SELECT city, COUNT(*) FROM orders GROUP BY city;\n\nGROUP BY collects rows with the same city. COUNT(*) counts the rows in each group. A WHERE clause before GROUP BY filters the input rows."},
            {"web","A meaningful page","<main>\n  <h1>Field notes</h1>\n  <p>My first post</p>\n</main>\n\nThe main element identifies the primary content. Use h1 for the page heading. Add h1 { color: navy; } inside a style tag in the page head."}};
        int i=0;
        for(var l:lessons){
            String key="lesson"+(++i);
            if(lookup(key)==null)save(key,"lesson",new Row("cid",l[0],"title",l[1],"body",l[2]));
        }
    }
    List<Row> handle(String op,Row q)throws Exception{
        return switch(op){
            case "list" -> course("lesson",q).toList();
            case "file" -> {
                Row f=find(q.s("file"));
                check(f.s("kind").equals("file") && f.s("cid").equals(q.s("cid")),"Invalid file");
                yield one(f);
            }
            case "upload" -> {
                check(Files.isRegularFile(data.resolve(q.s("file"))),"Upload failed");
                yield one(save(q.s("file"),"file",q.pick("cid uid filename type purpose")));
            }
            case "add" -> {
                check(!q.s("file").isEmpty()||!q.s("body").isBlank(),"Write a lesson or attach a file");
                check(q.s("body").length()<=30000,"Lesson too long");
                yield one(save(id(),"lesson",q.pick("cid body file filename type").plus(new Row("title",q.need("title",120)))));
            }
            default -> throw new IllegalArgumentException("Unknown content action");
        };
    }
}
