import java.util.*;

class AssessmentService extends Service {
    static final int PASS=60;
    void seed()throws Exception{
        if(lookup("practice")==null)save("practice","task",new Row("cid","java","title","Write a square method","body","Submit a static Java method named square that returns the square of an int. Include an example call."));
        String[][] tests={{"java","Which type represents a whole number?","int","boolean","String","0"},
            {"sql","Which clause groups matching rows?","WHERE","GROUP BY","ORDER BY","1"},
            {"web","Which tag identifies the primary content?","<footer>","<nav>","<main>","2"}};
        for(var t:tests)if(lookup("test"+t[0])==null)
            save("test"+t[0],"quiz",new Row("cid",t[0],"title","Knowledge check","count",1,"q0",t[1],"a0",t[2],"b0",t[3],"c0",t[4],"key0",t[5]));
    }
    List<Row> items(Row q){
        return assessmentStream(q).map(r->{
            Row clean=r.plus(new Row());
            clean.keySet().removeIf(k->k.startsWith("key"));
            return clean;
        }).toList();
    }
    java.util.stream.Stream<Row> assessmentStream(Row q){
        return java.util.stream.Stream.concat(course("task",q),course("quiz",q));
    }
    List<Row> results(Row q){
        return course("result",q).filter(r->q.s("manager").equals("true")||r.s("uid").equals(q.s("uid"))).toList();
    }
    List<Row> handle(String op,Row q)throws Exception{
        if(op.equals("items"))return items(q);
        if(op.equals("results"))return results(q);
        if(op.equals("addTask"))return one(save(id(),"task",new Row("cid",q.s("cid"),"title",q.need("title",120),"body",q.need("body",5000))));
        if(op.equals("addQuiz")){
            int n=q.number("count",1,15);
            Row quiz=new Row("cid",q.s("cid"),"title",q.need("title",120),"count",n);
            for(int i=0;i<n;i++){
                for(String field:List.of("q","a","b","c"))quiz.put(field+i,q.need(field+i,500));
                quiz.put("key"+i,""+q.number("key"+i,0,2));
                check(new HashSet<>(List.of(quiz.s("a"+i),quiz.s("b"+i),quiz.s("c"+i))).size()==3,"Options must be distinct");
            }
            save(id(),"quiz",quiz);return ok();
        }
        if(op.equals("grade")){
            Row sub=find(q.s("result"));
            check(sub.s("kind").equals("result") && sub.s("cid").equals(q.s("cid")) && sub.s("mode").equals("task"),"Invalid submission");
            check(sub.s("score").isEmpty(),"Already graded");
            check(q.s("feedback").length()<=2000,"Feedback too long");
            return one(save(sub.s("id"),"result",sub.plus(new Row("score",q.number("score",0,100),"feedback",q.s("feedback")))));
        }
        Row item=find(q.s("item"));
        check(item.s("cid").equals(q.s("cid")),"Invalid assessment");
        String key=q.s("item")+":"+q.s("uid");
        Row old=lookup(key);
        check(old==null||(!old.s("score").isEmpty() && Integer.parseInt(old.s("score"))<PASS),"Already passed or awaiting review");
        Row result=q.pick("cid uid item").plus(new Row("mode",item.s("kind"),"date",today(),"attempt",old==null?1:Integer.parseInt(old.s("attempt"))+1));
        if(op.equals("submit") && item.s("kind").equals("task")){
            check(!q.s("answer").isBlank() || !q.s("file").isEmpty(),"Attach a file or write an answer");
            check(q.s("answer").length()<=30000,"Answer too long");
            result.putAll(q.pick("answer file filename type"));
        }else{
            check(op.equals("attempt") && item.s("kind").equals("quiz"),"Invalid quiz");
            int n=Integer.parseInt(item.s("count")),right=0;
            for(int i=0;i<n;i++)if(item.s("key"+i).equals(""+q.number("choice"+i,0,2)))right++;
            result.put("score",""+(100*right/n));
            result.put("feedback",right+" of "+n+" correct");
        }
        return one(save(key,"result",result));
    }
}
