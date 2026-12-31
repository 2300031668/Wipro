import {Component,Input,Output,EventEmitter} from '@angular/core';import {Student,students} from './student-data';
@Component({selector:'app-child',standalone:true,template:`<article><h2>{{student.studentName}}</h2><p>{{student.department}} · {{student.marks}}</p><button (click)="selected.emit(student)">Select</button></article>`})
export class ChildComponent{@Input({required:true}) student!:Student;@Output() selected=new EventEmitter<Student>()}
@Component({selector:'student-card',standalone:true,imports:[ChildComponent],template:`<app-child [student]="student" (selected)="selected.emit($event)"/>`})
export class StudentCardComponent{@Input({required:true}) student!:Student;@Output() selected=new EventEmitter<Student>()}
@Component({selector:'app-parent',standalone:true,imports:[StudentCardComponent],template:`<section><h1>Parent to child and child to parent</h1><div class="cards">@for(s of records;track s.studentId){<student-card [student]="s" (selected)="chosen=$event"/>}</div>@if(chosen){<p>Selected: {{chosen.studentName}}</p>}</section>`})
export class ParentComponent{records=students;chosen?:Student}
@Component({selector:'app-root',standalone:true,imports:[ParentComponent],template:`<main><app-parent/></main>`})export class AppComponent{}
