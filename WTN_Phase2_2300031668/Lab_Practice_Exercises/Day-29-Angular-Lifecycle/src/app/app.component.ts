import {Component,Input,OnInit,OnChanges,OnDestroy,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked,SimpleChanges} from '@angular/core';
import {Student,students} from './student-data';
@Component({selector:'lifecycle-student',standalone:true,template:`<section><h2>{{student?.studentName}}</h2><p>Marks: {{student?.marks}}</p><p>Elapsed seconds: {{elapsed}}</p><ul>@for(s of records;track s.studentId){<li>{{s.studentName}}</li>}</ul></section>`})
export class LifecycleComponent implements OnInit,OnChanges,OnDestroy,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked{
 @Input() student?:Student;records:Student[]=[];elapsed=0;private timer?:ReturnType<typeof setInterval>;
 ngOnChanges(c:SimpleChanges){console.log('ngOnChanges',c)}
 ngOnInit(){console.log('ngOnInit');this.records=[...students];this.timer=setInterval(()=>this.elapsed++,1000)}
 ngDoCheck(){console.log('ngDoCheck')}
 ngAfterContentInit(){console.log('ngAfterContentInit')}
 ngAfterContentChecked(){console.log('ngAfterContentChecked')}
 ngAfterViewInit(){console.log('ngAfterViewInit')}
 ngAfterViewChecked(){console.log('ngAfterViewChecked')}
 ngOnDestroy(){console.log('ngOnDestroy: timer cleared');if(this.timer!==undefined)clearInterval(this.timer)}
}
@Component({selector:'app-root',standalone:true,imports:[LifecycleComponent],template:`<main><h1>Angular lifecycle hooks</h1><button (click)="change()">Change input</button><button (click)="visible=!visible">{{visible?'Destroy':'Create'}} component</button>@if(visible){<lifecycle-student [student]="selected"/>}</main>`})
export class AppComponent{visible=true;selected=students[0];change(){this.selected={...this.selected,marks:Math.min(100,this.selected.marks+1)}}}
