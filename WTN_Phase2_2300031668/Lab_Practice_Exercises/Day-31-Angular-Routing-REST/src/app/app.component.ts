import {Component,OnInit,OnDestroy} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {RouterLink,RouterOutlet,Routes,ActivatedRoute,Router} from '@angular/router';
import {Student,StudentService} from './student.service';
import {Subscription} from 'rxjs';
@Component({standalone:true,imports:[RouterLink],template:`<section><h1>Student Management</h1><a routerLink="/students">View students</a> <a routerLink="/add-student">Add student</a></section>`})export class HomeComponent{}
@Component({standalone:true,imports:[CommonModule,RouterLink],template:`<section><h1>Students</h1><a routerLink="/add-student">Add student</a>
@if(loading){<p>Loading records…</p>}@if(error){<p class="error">{{error}}</p>}
<table><thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th><th>Action</th></tr></thead><tbody>@for(s of records;track s.studentId){<tr><td>{{s.studentId}}</td><td><a [routerLink]="['/students',s.studentId]">{{s.studentName}}</a></td><td>{{s.department}}</td><td>{{s.marks}}</td><td><a [routerLink]="['/students',s.studentId,'edit']">Edit</a> <button (click)="remove(s.studentId)">Delete</button></td></tr>}</tbody></table></section>`})
export class StudentComponent implements OnInit{
 records:Student[]=[];loading=false;error='';constructor(private api:StudentService){}ngOnInit(){this.load()}
 load(){this.loading=true;this.error='';this.api.getStudents().subscribe({next:data=>{this.records=data;this.loading=false},error:e=>{this.error=e.message;this.loading=false}})}
 remove(id:number|undefined){if(id!==undefined)this.api.deleteStudent(id).subscribe({next:()=>this.load(),error:e=>this.error=e.message})}
}
@Component({standalone:true,imports:[RouterLink],template:`<section><a routerLink="/students">Back to students</a><h1>Student details</h1>@if(student){<p>{{student.studentId}} · {{student.studentName}} · {{student.department}}</p><p>{{student.email}} · {{student.marks}} marks</p>}@else{<p>{{error||'Loading…'}}</p>}</section>`})
export class StudentDetailsComponent implements OnInit,OnDestroy{
 student?:Student;error='';private subscription?:Subscription;constructor(private route:ActivatedRoute,private api:StudentService){}
 ngOnInit(){this.subscription=this.route.paramMap.subscribe(params=>{this.student=undefined;this.error='';const id=Number(params.get('id'));this.api.getStudentById(id).subscribe({next:s=>this.student=s,error:e=>this.error=e.message})})}
 ngOnDestroy(){this.subscription?.unsubscribe()}
}
@Component({standalone:true,imports:[FormsModule,RouterLink],template:`<section><h1>{{id?'Edit':'Register'}} student</h1><form #f="ngForm" (ngSubmit)="save(f.valid??false)">
<label>Name<input name="studentName" [(ngModel)]="form.studentName" required/></label><label>Email<input name="email" [(ngModel)]="form.email" required email/></label><label>Department<input name="department" [(ngModel)]="form.department" required/></label><label>Marks<input type="number" name="marks" [(ngModel)]="form.marks" required min="0" max="100"/></label><button type="submit" [disabled]="f.invalid">Save</button> <a routerLink="/students">Cancel</a></form><p class="error">{{error}}</p></section>`})
export class StudentFormComponent implements OnInit{
 id=0;form:Student={studentName:'',department:'',email:'',marks:0};error='';
 constructor(private api:StudentService,private route:ActivatedRoute,private router:Router){}
 ngOnInit(){this.id=Number(this.route.snapshot.paramMap.get('id'));if(this.id)this.api.getStudentById(this.id).subscribe({next:s=>this.form=s,error:e=>this.error=e.message})}
 save(valid:boolean){if(!valid)return;const call=this.id?this.api.updateStudent(this.id,this.form):this.api.addStudent(this.form);call.subscribe({next:()=>this.router.navigate(['/students']),error:e=>this.error=e.message})}
}
export const routes:Routes=[{path:'home',component:HomeComponent},{path:'students',component:StudentComponent},{path:'students/:id/edit',component:StudentFormComponent},{path:'students/:id',component:StudentDetailsComponent},{path:'add-student',component:StudentFormComponent},{path:'',redirectTo:'home',pathMatch:'full'},{path:'**',redirectTo:'home'}];
@Component({selector:'app-root',standalone:true,imports:[RouterLink,RouterOutlet],template:`<header><nav><a routerLink="/home">Home</a> · <a routerLink="/students">Students</a> · <a routerLink="/add-student">Add student</a></nav></header><main><router-outlet/></main>`})export class AppComponent{}
