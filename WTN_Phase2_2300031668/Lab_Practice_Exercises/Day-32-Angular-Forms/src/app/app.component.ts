import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule,ReactiveFormsModule,FormBuilder,Validators} from '@angular/forms';
import {RouterLink,RouterOutlet,Routes} from '@angular/router';
import {Student,StudentService} from './student.service';
@Component({standalone:true,imports:[CommonModule,FormsModule],template:`
<section><h1>Template-driven form</h1><form #f="ngForm" (ngSubmit)="submit(f.valid??false)">
<label>Name<input name="name" [(ngModel)]="student.studentName" required minlength="2" #name="ngModel"></label>@if(name.invalid&&(name.touched||f.submitted)){<p class="error">Name must contain at least two characters.</p>}
<label>Email<input name="email" [(ngModel)]="student.email" required email #email="ngModel"></label>@if(email.invalid&&(email.touched||f.submitted)){<p class="error">Valid email is required.</p>}
<label>Department<input name="department" [(ngModel)]="student.department" required pattern="[A-Za-z ]+" #dept="ngModel"></label>@if(dept.invalid&&(dept.touched||f.submitted)){<p class="error">Department is required; letters only.</p>}
<label>Marks<input name="marks" type="number" [(ngModel)]="student.marks" required min="0" max="100" #marks="ngModel"></label>@if(marks.invalid&&(marks.touched||f.submitted)){<p class="error">Marks must be between 0 and 100.</p>}
<button type="submit">Register</button></form><p>{{message}}</p></section>`})
export class TemplateFormComponent{
 student:Student={studentName:'',email:'',department:'',marks:0};message='';constructor(private api:StudentService){}
 submit(valid:boolean){if(!valid){this.message='Correct validation errors.';return}this.api.addStudent(this.student).subscribe({next:s=>this.message='Registered student '+s.studentId,error:e=>this.message=e.message})}
}
@Component({standalone:true,imports:[CommonModule,ReactiveFormsModule],template:`
<section><h1>Reactive form</h1><form [formGroup]="form" (ngSubmit)="submit()">
<label>Name<input formControlName="studentName"></label>@if(form.controls.studentName.invalid&&form.controls.studentName.touched){<p class="error">Name must contain at least two characters.</p>}
<label>Email<input formControlName="email" type="email"></label>@if(form.controls.email.invalid&&form.controls.email.touched){<p class="error">Valid email is required.</p>}
<label>Department<input formControlName="department"></label>@if(form.controls.department.invalid&&form.controls.department.touched){<p class="error">Department is required; letters only.</p>}
<label>Marks<input formControlName="marks" type="number"></label>@if(form.controls.marks.invalid&&form.controls.marks.touched){<p class="error">Marks must be between 0 and 100.</p>}
<button type="submit">Register</button></form><p>{{message}}</p></section>`})
export class ReactiveFormComponent{
 form=this.fb.nonNullable.group({studentName:['',[Validators.required,Validators.minLength(2)]],email:['',[Validators.required,Validators.email]],department:['',[Validators.required,Validators.pattern('[A-Za-z ]+')]],marks:[0,[Validators.required,Validators.min(0),Validators.max(100)]]});
 message='';constructor(private fb:FormBuilder,private api:StudentService){}
 submit(){if(this.form.invalid){this.form.markAllAsTouched();this.message='Correct validation errors.';return}this.api.addStudent(this.form.getRawValue()).subscribe({next:s=>this.message='Registered student '+s.studentId,error:e=>this.message=e.message})}
}
export const routes:Routes=[{path:'template',component:TemplateFormComponent},{path:'reactive',component:ReactiveFormComponent},{path:'',redirectTo:'template',pathMatch:'full'}];
@Component({selector:'app-root',standalone:true,imports:[RouterLink,RouterOutlet],template:`<main><nav><a routerLink="/template">Template-driven form</a> · <a routerLink="/reactive">Reactive form</a></nav><router-outlet/></main>`})export class AppComponent{}
