import java.util.*;
class CertificateService extends Service {
    List<Row> handle(String op,Row q)throws Exception{
        if(op.equals("verify"))return one(find(q.s("code")).pick("id name title date"));
        if(op.equals("list"))return rows("award").filter(r->r.s("uid").equals(q.s("uid"))).toList();
        var old=course("award",q).filter(r->r.s("uid").equals(q.s("uid"))).findFirst();
        if(old.isPresent())return one(old.get());
        Row progress=get(4,"progress",q.pick("uid cid"));
        check(progress.s("percent").equals("100"),"Complete all lessons and pass every assessment first");
        return one(save(id(),"award",q.pick("uid cid name title").plus(new Row("date",today()))));
    }
}
