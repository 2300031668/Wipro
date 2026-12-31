import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {students} from './student-data';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],template:`
<main><h1>Directives and pipes</h1><section>
<label>Department <select [(ngModel)]="department"><option value="">All</option><option>CSE</option><option>ECE</option><option>IT</option></select></label>
@switch(department){@case('CSE'){<p>Computer Science</p>}@case('ECE'){<p>Electronics</p>}@case('IT'){<p>Information Technology</p>}@default{<p>All departments</p>}}
@if(filtered.length){<ul>@for(s of filtered;track s.studentId){<li [ngClass]="{pass:s.marks>=40}" [ngStyle]="{'font-weight':'bold'}">{{s.studentName|uppercase}} · {{s.department|lowercase}} · {{s.marks|number:'1.2-2'}}</li>}</ul>}@else{<p>No records</p>}
<p>{{today|date:'mediumDate'}} · {{fee|currency:'INR'}}</p>
<h2>Traditional structural directives</h2><ul *ngIf="filtered.length"><li *ngFor="let s of filtered">{{s.studentName}}</li></ul><div [ngSwitch]="department"><span *ngSwitchCase="'CSE'">CSE selected</span><span *ngSwitchDefault>Other departments</span></div>
</section></main>`})
export class AppComponent{department='';today=new Date();fee=1500;get filtered(){return students.filter(s=>!this.department||s.department===this.department)}}
