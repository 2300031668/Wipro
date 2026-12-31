import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
@Component({selector:'app-student',standalone:true,imports:[FormsModule],template:`
<section><h1>Student profile</h1><p>Name: {{studentName}}</p><p>Department: {{department}}</p>
<label>Student Name <input [(ngModel)]="studentName"></label>
<label>Department <input [value]="department" readonly></label>
<button (click)="changeDepartment()">Change department</button><button (click)="visible=!visible">Toggle marks</button>
@if(visible){<p>Marks: {{marks}}</p>}</section>`})
export class StudentComponent{
 studentName='Asha Rao';department='CSE';marks=85;visible=true;
 changeDepartment(){this.department=this.department==='CSE'?'ECE':'CSE'}
}
@Component({selector:'app-root',standalone:true,imports:[StudentComponent],template:`<main><app-student/></main>`})export class AppComponent{}
