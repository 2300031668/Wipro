import java.util.*;
import java.util.stream.*;

class EnrollmentService extends Service {
    void seed()throws Exception{
        if(lookup("java:student")==null)save("java:student","enrollment",new Row("uid","student","cid","java","done","lesson1","date",today()));
    }
    List<Row> handle(String op,Row q)throws Exception{
        String key=q.s("cid")+":"+q.s("uid");
        if(op.equals("list"))return rows("enrollment").filter(r->q.s("uid").isEmpty()||r.s("uid").equals(q.s("uid"))).toList();
        if(op.equals("enroll")){
            check(lookup(key)==null,"Already enrolled");
            return one(save(key,"enrollment",q.pick("uid cid").plus(new Row("date",today()))));
        }
        Row e=find(key);
        if(op.equals("check"))return one(e);
        List<Row> lessons=call(5,"list",q);
        Set<String> done=Arrays.stream(e.s("done").split(",")).filter(s->!s.isBlank()).collect(Collectors.toSet());
        if(op.equals("finish")){
            check(lessons.stream().anyMatch(l->l.s("id").equals(q.s("lesson"))),"Invalid lesson");
            done.add(q.s("lesson"));
            return one(save(key,"enrollment",e.plus(new Row("done",String.join(",",done)))));
        }
        int total=lessons.size()+call(6,"items",q).size();
        long passed=call(6,"results",q.pick("uid cid")).stream()
            .filter(r->!r.s("score").isEmpty() && Integer.parseInt(r.s("score"))>=AssessmentService.PASS).count();
        long count=done.size()+passed;
        return one(e.plus(new Row("total",total,"completed",count,"percent",total==0?0:100*count/total)));
    }
}
