import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
export interface Student{studentId?:number;studentName:string;department:string;email:string;marks:number}
@Injectable({providedIn:'root'})
export class StudentService{
 private readonly url='http://localhost:8080/students';
 constructor(private http:HttpClient){}
 getStudents(){return this.http.get<Student[]>(this.url)}
 getStudentById(id:number){return this.http.get<Student>(this.url+'/'+id)}
 addStudent(s:Student){return this.http.post<Student>(this.url,s)}
 updateStudent(id:number,s:Student){return this.http.put<Student>(this.url+'/'+id,s)}
 deleteStudent(id:number){return this.http.delete<void>(this.url+'/'+id)}
}
