import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {StudentService,Student} from './student.service';
@Component({selector:'app-root',standalone:true,imports:[FormsModule,CommonModule],template:`
<main><h1>Student service and dependency injection</h1><section><form (ngSubmit)="save()"><label>Name<input name="name" [(ngModel)]="form.studentName" required></label><label>Department<input name="department" [(ngModel)]="form.department" required></label><label>Email<input name="email" [(ngModel)]="form.email" required type="email"></label><label>Marks<input name="marks" [(ngModel)]="form.marks" min="0" max="100" type="number" required></label><button>{{editing?'Update':'Add'}} student</button></form></section><section>@for(s of records;track s.studentId){<article>{{s.studentName}} — {{s.department}} — {{s.marks}} <button (click)="edit(s.studentId)">Edit</button><button (click)="remove(s.studentId)">Delete</button></article>}</section></main>`})
export class AppComponent {
 form:Omit<Student,'studentId'>={studentName:'',department:'',email:'',marks:0};editing:number|null=null;
 constructor(private api:StudentService){}
 get records(){return this.api.getStudents()}
 edit(id:number){const s=this.api.getStudentById(id);if(s){this.editing=id;this.form={studentName:s.studentName,department:s.department,email:s.email,marks:s.marks}}}
 save(){if(!this.form.studentName.trim()||!this.form.department.trim()||!this.form.email.includes('@')||this.form.marks<0||this.form.marks>100)return;if(this.editing===null)this.api.addStudent(this.form);else this.api.updateStudent(this.editing,this.form);this.editing=null;this.form={studentName:'',department:'',email:'',marks:0}}
 remove(id:number){this.api.deleteStudent(id)}
}
