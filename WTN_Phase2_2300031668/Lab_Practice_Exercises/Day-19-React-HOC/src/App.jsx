import React,{useState,useEffect} from 'react';
import {initialStudents,StudentList,CourseList} from './components.jsx';
// HOC wraps a component with logging; render props invoke a callback with state.
export function withLogger(Wrapped){return function Logged(props){useEffect(()=>{console.log(Wrapped.name+' mounted');return()=>console.log(Wrapped.name+' unmounted')},[]);return <Wrapped {...props}/>}}
const LoggedStudents=withLogger(StudentList),LoggedCourses=withLogger(CourseList);
export function Toggle({render}){const [visible,setVisible]=useState(false);return render({visible,toggle:()=>setVisible(x=>!x)})}

export default function App(){return <main><h1>Higher-order components and render props</h1><section><h2>Normal component</h2><StudentList students={initialStudents.slice(0,2)}/></section><section><h2>Logged student and course lists</h2><LoggedStudents/><LoggedCourses/></section><section><Toggle render={({visible,toggle})=><><button onClick={toggle}>Toggle courses</button>{visible&&<CourseList/>}</>}/></section></main>}
