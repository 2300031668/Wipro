import React,{useState} from 'react';
import {Header,Footer,StudentList,StudentDetails,initialStudents} from './components.jsx';
export default function App(){
 const [selected,setSelected]=useState(initialStudents[0]);
 return <><Header/><main><h1>Student records</h1><StudentList onSelect={setSelected}/><StudentDetails student={selected}/></main><Footer/></>
}
