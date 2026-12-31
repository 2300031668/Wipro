import React from 'react';import {Link,Routes,Route,Outlet,useParams,useNavigate} from 'react-router-dom';
import {initialStudents,StudentDetails} from './components.jsx';
function Directory(){return <><h1>Student directory</h1><ul>{initialStudents.map(s=><li key={s.studentId}><Link to={String(s.studentId)}>{s.studentName}</Link></li>)}</ul><Outlet/></>}
function Details(){const {id}=useParams();const navigate=useNavigate();return <section><StudentDetails student={initialStudents.find(s=>s.studentId===Number(id))}/><button onClick={()=>navigate('/students')}>Back to list</button></section>}
export default function App(){return <main><nav><Link to="/">Home</Link><Link to="/students">Students</Link></nav><Routes><Route path="/" element={<h1>Nested and dynamic routing</h1>}/><Route path="/students" element={<Directory/>}><Route index element={<p>Select a student</p>}/><Route path=":id" element={<Details/>}/></Route></Routes></main>}
