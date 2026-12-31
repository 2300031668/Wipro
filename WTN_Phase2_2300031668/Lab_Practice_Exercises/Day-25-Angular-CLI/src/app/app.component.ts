import {Component} from '@angular/core';
@Component({selector:'app-header',standalone:true,template:`<header><h2>Student Management</h2></header>`})export class HeaderComponent{}
@Component({selector:'app-footer',standalone:true,template:`<footer>Wipro TalentNext</footer>`})export class FooterComponent{}
@Component({selector:'app-home',standalone:true,template:`<section><h1>Welcome to Angular</h1><p>Student Management System</p></section>`})export class HomeComponent{}
@Component({selector:'app-student',standalone:true,template:`<section><h2>Student profile</h2><p>{{name}} — {{department}}</p></section>`})export class StudentComponent{name='Asha Rao';department='CSE'}
@Component({selector:'app-root',standalone:true,imports:[HeaderComponent,FooterComponent,HomeComponent,StudentComponent],template:`<app-header/><main><app-home/><app-student/></main><app-footer/>`})
export class AppComponent{}
