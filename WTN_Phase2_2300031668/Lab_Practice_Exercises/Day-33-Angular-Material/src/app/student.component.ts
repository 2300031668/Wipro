import {Component,Inject,OnInit,AfterViewInit,ViewChild} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink,ActivatedRoute,Router} from '@angular/router';
import {ReactiveFormsModule,FormBuilder,Validators} from '@angular/forms';
import {MatTableModule,MatTableDataSource} from '@angular/material/table';
import {MatPaginatorModule,MatPaginator} from '@angular/material/paginator';
import {MatSortModule,MatSort} from '@angular/material/sort';
import {MatFormFieldModule} from '@angular/material/form-field';import {MatInputModule} from '@angular/material/input';import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule,MatDialog,MAT_DIALOG_DATA,MatDialogRef} from '@angular/material/dialog';
import {Student,StudentService} from './student.service';
@Component({standalone:true,imports:[MatDialogModule,MatButtonModule],template:`<h2 mat-dialog-title>Delete student?</h2><mat-dialog-content>{{data.studentName}} will be removed.</mat-dialog-content><mat-dialog-actions><button mat-button mat-dialog-close>Cancel</button><button mat-flat-button color="warn" (click)="dialog.close(true)">Delete</button></mat-dialog-actions>`})
export class DeleteDialog{constructor(@Inject(MAT_DIALOG_DATA) public data:Student,public dialog:MatDialogRef<DeleteDialog>){}}
@Component({standalone:true,imports:[CommonModule,RouterLink,MatTableModule,MatPaginatorModule,MatSortModule,MatFormFieldModule,MatInputModule,MatButtonModule,MatDialogModule],template:`
<div class="heading"><h1>Student dashboard</h1><a mat-raised-button color="primary" routerLink="/add-student">Add student</a></div>
<mat-form-field><mat-label>Search</mat-label><input matInput (input)="filter($event)" placeholder="Name or department"></mat-form-field>
<button mat-button (click)="load()">Refresh</button>
@if(loading){<p>Loading records…</p>}@if(error){<p class="error">{{error}}</p>}
<div class="table"><table mat-table [dataSource]="data" matSort>
<ng-container matColumnDef="studentId"><th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th><td mat-cell *matCellDef="let row">{{row.studentId}}</td></ng-container>
<ng-container matColumnDef="studentName"><th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th><td mat-cell *matCellDef="let row">{{row.studentName}}</td></ng-container>
<ng-container matColumnDef="department"><th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th><td mat-cell *matCellDef="let row">{{row.department}}</td></ng-container>
<ng-container matColumnDef="email"><th mat-header-cell *matHeaderCellDef>Email</th><td mat-cell *matCellDef="let row">{{row.email}}</td></ng-container>
<ng-container matColumnDef="marks"><th mat-header-cell *matHeaderCellDef mat-sort-header>Marks</th><td mat-cell *matCellDef="let row">{{row.marks}}</td></ng-container>
<ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Actions</th><td mat-cell *matCellDef="let row"><a mat-button [routerLink]="['/students',row.studentId]">View</a><a mat-button [routerLink]="['/students',row.studentId,'edit']">Edit</a><button mat-button color="warn" (click)="remove(row)">Delete</button></td></ng-container>
<tr mat-header-row *matHeaderRowDef="columns"></tr><tr mat-row *matRowDef="let row;columns:columns"></tr></table></div><mat-paginator [pageSizeOptions]="[5,10,25]" [pageSize]="5" showFirstLastButtons/>
@if(!loading&&!data.data.length){<p>No records.</p>}
`})
export class StudentComponent implements OnInit,AfterViewInit{
 data=new MatTableDataSource<Student>();columns=['studentId','studentName','department','email','marks','actions'];loading=false;error='';
 @ViewChild(MatPaginator) paginator!:MatPaginator;@ViewChild(MatSort) sort!:MatSort;
 constructor(private api:StudentService,private dialog:MatDialog){}
 ngOnInit(){this.load()}ngAfterViewInit(){this.data.paginator=this.paginator;this.data.sort=this.sort}
 load(){this.loading=true;this.error='';this.api.getStudents().subscribe({next:rows=>{this.data.data=rows;this.loading=false},error:e=>{this.loading=false;this.error=e.message}})}
 filter(e:Event){this.data.filter=(e.target as HTMLInputElement).value.trim().toLowerCase();this.data.paginator?.firstPage()}
 remove(row:Student){this.dialog.open(DeleteDialog,{data:row}).afterClosed().subscribe(ok=>{if(ok&&row.studentId)this.api.deleteStudent(row.studentId).subscribe({next:()=>this.load(),error:e=>this.error=e.message})})}
}
@Component({standalone:true,imports:[RouterLink,CommonModule,MatButtonModule],template:`<a routerLink="/students">Back to list</a><h1>Student details</h1>@if(student){<section><h2>{{student.studentName}}</h2><p>{{student.email}}</p><p>{{student.department}} · {{student.marks}} marks</p><a mat-button [routerLink]="['/students',student.studentId,'edit']">Edit</a></section>}@else{<p>{{error||'Loading…'}}</p>}`})
export class StudentDetailsComponent implements OnInit{student?:Student;error='';constructor(private route:ActivatedRoute,private api:StudentService){}ngOnInit(){this.api.getStudentById(Number(this.route.snapshot.paramMap.get('id'))).subscribe({next:s=>this.student=s,error:e=>this.error=e.message})}}
@Component({standalone:true,imports:[CommonModule,ReactiveFormsModule,RouterLink,MatFormFieldModule,MatInputModule,MatButtonModule],template:`
<h1>{{id?'Update':'Register'}} student</h1><section><form [formGroup]="form" (ngSubmit)="submit()">
@for(field of fields;track field.key){<mat-form-field appearance="outline"><mat-label>{{field.label}}</mat-label><input matInput [type]="field.type" [formControlName]="field.key"/><mat-error>{{field.error}}</mat-error></mat-form-field>}
<button mat-raised-button color="primary" type="submit" [disabled]="busy">Save</button> <a mat-button routerLink="/students">Cancel</a></form>@if(error){<p class="error">{{error}}</p>}</section>
`})
export class StudentFormComponent implements OnInit{
 id:number|null=null;busy=false;error='';
 form=this.fb.nonNullable.group({studentName:['',[Validators.required,Validators.minLength(2)]],email:['',[Validators.required,Validators.email]],department:['',[Validators.required,Validators.pattern('[A-Za-z ]+')]],marks:[0,[Validators.required,Validators.min(0),Validators.max(100)]]});
 fields=[{key:'studentName',label:'Name',type:'text',error:'At least 2 characters required'},{key:'email',label:'Email',type:'email',error:'Valid email required'},{key:'department',label:'Department',type:'text',error:'Letters only'},{key:'marks',label:'Marks',type:'number',error:'Enter 0–100'}];
 constructor(private fb:FormBuilder,private api:StudentService,private route:ActivatedRoute,private router:Router){}
 ngOnInit(){const p=this.route.snapshot.paramMap.get('id');if(p){this.id=Number(p);this.api.getStudentById(this.id).subscribe({next:s=>this.form.patchValue(s),error:e=>this.error=e.message})}}
 submit(){if(this.form.invalid){this.form.markAllAsTouched();return}this.busy=true;this.error='';const s=this.form.getRawValue();const req=this.id?this.api.updateStudent(this.id,s):this.api.addStudent(s);req.subscribe({next:()=>this.router.navigate(['/students']),error:e=>{this.busy=false;this.error=e.message}})}
}
