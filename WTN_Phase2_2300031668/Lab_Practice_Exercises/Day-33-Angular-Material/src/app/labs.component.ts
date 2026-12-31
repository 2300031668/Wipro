import {Component,Input,Output,EventEmitter,OnInit,OnChanges,OnDestroy,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked,SimpleChanges} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Student,StudentService} from './student.service';
@Component({selector:'student-card',standalone:true,imports:[CommonModule],template:`<article><h3>{{student.studentName | uppercase}}</h3><p>{{student.department}} · {{student.marks}}</p><button (click)="selected.emit(student)">Select</button></article>`})
export class StudentCardComponent implements OnChanges,OnInit,OnDestroy,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked{
 @Input({required:true}) student!:Student;@Output() selected=new EventEmitter<Student>();
 ngOnChanges(c:SimpleChanges){console.log('ngOnChanges',c)}ngOnInit(){console.log('ngOnInit',this.student.studentName)}
 ngDoCheck(){console.log('ngDoCheck')}ngAfterContentInit(){console.log('ngAfterContentInit')}ngAfterContentChecked(){console.log('ngAfterContentChecked')}
 ngAfterViewInit(){console.log('ngAfterViewInit')}ngAfterViewChecked(){console.log('ngAfterViewChecked')}ngOnDestroy(){console.log('ngOnDestroy')}
}
@Component({selector:'parent-students',standalone:true,imports:[StudentCardComponent],template:`<h2>Parent and child communication</h2><button (click)="changeFirst()">Change first student input</button><div class="cards">@for(s of students;track s.studentId){<student-card [student]="s" (selected)="chosen=$event"/>}</div>@if(chosen){<p>Selected: {{chosen.studentName}}</p>}`})
export class ParentComponent{
 @Input() students:Student[]=[];chosen?:Student;
 changeFirst(){if(this.students.length)this.students=this.students.map((s,i)=>i===0?{...s,marks:Math.min(100,s.marks+1)}:s)}
}
@Component({standalone:true,imports:[CommonModule,FormsModule,ParentComponent],template:`
<h1>Angular practical exercises</h1>
<section><h2>Student profile and data binding</h2><label>Name <input [(ngModel)]="profile.studentName" /></label><input [value]="profile.department" readonly/><button (click)="visible=!visible">Toggle profile</button>
@if(visible){<p>{{profile.studentName}} is in {{profile.department}}.</p>} @else {<p>Profile hidden</p>}
<p [ngClass]="{pass:profile.marks>=40}" [ngStyle]="{'font-weight':'bold'}">Marks: {{profile.marks | number:'1.2-2'}}</p>
<label>Department filter <select [(ngModel)]="department"><option value="">All</option><option>CSE</option><option>ECE</option><option>IT</option></select></label>
@switch(department){@case('CSE'){<p>Computer Science</p>}@case('ECE'){<p>Electronics</p>}@case('IT'){<p>Information Technology</p>}@default{<p>All departments</p>}}
<ul>@for(s of filtered;track s.studentId){<li>{{s.studentName | uppercase}} — {{s.department | lowercase}}</li>}@empty{<li>No matching students</li>}</ul>
<p>Today: {{today | date:'mediumDate'}} · Fee: {{fee | currency:'INR'}}</p>
<h3>Traditional directives</h3><ul *ngIf="visible"><li *ngFor="let s of filtered">{{s.studentName}}</li></ul><div [ngSwitch]="department"><span *ngSwitchCase="'CSE'">CSE selected</span><span *ngSwitchDefault>Other departments</span></div></section>
<section><parent-students [students]="students"/></section>
<section><h2>Template-driven registration</h2><form #f="ngForm" (ngSubmit)="submitTemplate(f.valid??false)"><label>Name<input name="name" [(ngModel)]="templateStudent.studentName" required minlength="2" #name="ngModel"/></label>@if(name.invalid&&(name.touched||f.submitted)){<p class="error">Name must contain at least two characters.</p>}
<label>Email<input name="email" [(ngModel)]="templateStudent.email" required email #email="ngModel"/></label>@if(email.invalid&&(email.touched||f.submitted)){<p class="error">Valid email required.</p>}
<label>Department<input name="department" [(ngModel)]="templateStudent.department" required pattern="[A-Za-z ]+" #dept="ngModel"/></label>@if(dept.invalid&&(dept.touched||f.submitted)){<p class="error">Department is required; letters only.</p>}
<label>Marks<input name="marks" type="number" [(ngModel)]="templateStudent.marks" min="0" max="100" required #mark="ngModel"/></label>@if(mark.invalid&&(mark.touched||f.submitted)){<p class="error">Marks must be 0–100.</p>}<button type="submit">Submit to backend</button></form><p>{{message}}</p></section>
`})
export class LabsComponent implements OnInit,OnDestroy{
 constructor(private api:StudentService){}
 students:Student[]=[{studentId:1,studentName:'Asha Rao',department:'CSE',marks:85,email:'asha@example.com'},{studentId:2,studentName:'Ravi Kumar',department:'ECE',marks:75,email:'ravi@example.com'},{studentId:3,studentName:'Meera Devi',department:'IT',marks:95,email:'meera@example.com'}];
 profile=this.students[0];visible=true;department='';today=new Date();fee=1500;templateStudent:Student={studentName:'',email:'',department:'',marks:0};message='';private subscription?:import('rxjs').Subscription;
 get filtered(){return this.students.filter(s=>!this.department||s.department===this.department)}
 ngOnInit(){console.log('Lab initialized');this.subscription=this.api.getStudents().subscribe({next:rows=>{if(rows.length){this.students=rows;this.profile=rows[0]}},error:()=>console.log('Backend unavailable: showing lab examples')})}
 submitTemplate(valid:boolean){if(!valid){this.message='Correct validation errors';return}this.api.addStudent(this.templateStudent).subscribe({next:s=>{this.students=[...this.students,s];this.message='Student registered'},error:e=>this.message=e.message})}
 ngOnDestroy(){this.subscription?.unsubscribe();console.log('Lab cleanup')}
}
