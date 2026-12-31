interface Person { id:number; name:string; display():string }
class Student implements Person {
 constructor(public id:number,public name:string,public department:string,public marks:number){}
 display():string{return `${this.id}: ${this.name} (${this.department}) — ${this.marks}`}
 passed():boolean{return this.marks>=40}
}
class GraduateStudent extends Student{
 constructor(id:number,name:string,department:string,marks:number,public thesis:string){super(id,name,department,marks)}
 override display():string{return super.display()+' | Thesis: '+this.thesis}
}
const course:string='Full Stack';let active:boolean=true;let count:number=3;
const students:Student[]=[new Student(1,'Asha','CSE',89),new Student(2,'Ravi','ECE',35),new GraduateStudent(3,'Meera','IT',93,'Distributed systems')];
function average(values:number[]):number{return values.length?values.reduce((sum,x)=>sum+x,0)/values.length:0}
console.log(course,active,count);
for(const student of students){console.log(student.display(),student.passed()?'Pass':'Fail')}
console.log('Average:',average(students.map(s=>s.marks)).toFixed(2));
