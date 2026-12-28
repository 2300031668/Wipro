import java.util.*;
class UserService extends Service {
    void seed()throws Exception{
        String[] people={"admin","Maya Rao","instructor","Arjun Mehta","student","Ananya Sharma"};
        for(int i=0;i<people.length;i+=2){
            String role=people[i];
            if(lookup(role)==null)save(role,"user",new Row("name",people[i+1],"email",role+"@orbit.test","role",role,"active",true));
        }
    }
    List<Row> handle(String op,Row q)throws Exception{
        String uid=q.s("uid");
        if(op.equals("create")){
            check(Set.of("student","instructor").contains(q.s("role")),"Choose student or instructor");
            return one(save(uid,"user",q.pick("email role").plus(new Row("name",q.need("name",70),"active",true))));
        }
        if(op.equals("all"))return rows("user").toList();
        Row u=find(uid);
        return switch(op){
            case "active" -> {check(u.s("active").equals("true"),"Account suspended");yield one(u);}
            case "toggle" -> {
                check(!u.s("role").equals("admin"),"Cannot disable administrator");
                yield one(save(uid,"user",u.plus(new Row("active",!Boolean.parseBoolean(u.s("active"))))));
            }
            case "rename" -> one(save(uid,"user",u.plus(new Row("name",q.need("name",70)))));
            default -> one(u.pick("name id role"));
        };
    }
}
