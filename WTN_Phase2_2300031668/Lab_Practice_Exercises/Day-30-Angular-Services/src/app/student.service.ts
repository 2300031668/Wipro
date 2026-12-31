import {Injectable} from '@angular/core';import {Student,students} from './student-data';export type {Student};
@Injectable({providedIn:'root'})export class StudentService{
 private data:Student[]=[...students];private sequence=3;
 getStudents(){return [...this.data]}
 getStudentById(id:number){return this.data.find(s=>s.studentId===id)}
 addStudent(s:Omit<Student,'studentId'>){const record={...s,studentId:++this.sequence};this.data=[...this.data,record];return record}
 updateStudent(id:number,s:Omit<Student,'studentId'>){this.data=this.data.map(x=>x.studentId===id?{...s,studentId:id}:x)}
 deleteStudent(id:number){this.data=this.data.filter(x=>x.studentId!==id)}
}
