import java.util.*;
class CourseService extends Service {
    void seed()throws Exception{
        String[][] samples={
            {"java","Java Programming","Programming","Build your first Java program, explore types and methods, and write a reusable function."},
            {"sql","SQL Essentials","Data","Turn a table of orders into useful summaries with filters and aggregate functions."},
            {"web","Web Foundations","Web design","Structure an accessible page using semantic HTML and simple CSS."}};
        for(var c:samples)if(lookup(c[0])==null)save(c[0],"course",new Row("title",c[1],"category",c[2],"description",c[3],"owner","instructor","state","Published","art",c[0]));
    }
    List<Row> handle(String op,Row q)throws Exception{
        String cid=q.s("cid");
        return switch(op){
            case "list" -> rows("course").toList();
            case "reviews" -> rows("review").toList();
            case "review" -> one(save(cid+":"+q.s("uid"),"review",q.pick("cid uid").plus(new Row("stars",q.number("stars",1,5),"comment",q.need("comment",1200),"date",today()))));
            case "save" -> {
                Row c=cid.isEmpty()?new Row("owner",q.s("uid"),"art","orbit"):find(cid);
                check(Set.of("Published","Draft","Archived").contains(q.s("state")),"Invalid course status");
                yield one(save(cid.isEmpty()?id():cid,"course",c.plus(new Row("title",q.need("title",100),"category",q.need("category",40),"description",q.need("description",1600),"state",q.s("state")))));
            }
            default -> {Row c=find(cid);check(c.s("kind").equals("course"),"Unknown course");yield one(c);}
        };
    }
}
