import React,{useState,useEffect,useRef,Component} from 'react';
import {calculateMarks,validateRegistration} from './validation.js';
export const initialStudents=[
 {studentId:1,studentName:'Asha Rao',department:'CSE',marks:89},{studentId:2,studentName:'Ravi Kumar',department:'ECE',marks:76},{studentId:3,studentName:'Meera Devi',department:'CSE',marks:94},{studentId:4,studentName:'Arjun Singh',department:'MECH',marks:68},{studentId:5,studentName:'Nila Patel',department:'IT',marks:82}
];
export function Welcome(){return <section><h2>Welcome, {initialStudents[0].studentName}</h2><p>Student ID: 1 · Department: CSE</p></section>}
export function StudentCard({studentId,studentName,department,marks}){return <article className="student-card"><small>#{studentId}</small><h3>{studentName}</h3><p>{department} · {marks} marks</p></article>}
export function StudentDetails({student}){return student?<StudentCard {...student}/>:<p>Select a student</p>}
export function StudentList({students=initialStudents}){return <div className="cards">{students.map(s=><StudentCard key={s.studentId} {...s}/>)}</div>}
export function CourseList(){return <ul><li>Java</li><li>Web Development</li><li>Databases</li></ul>}
export function withLogger(Wrapped){return function Logged(props){useEffect(()=>{console.log(Wrapped.name+' mounted');return()=>console.log(Wrapped.name+' unmounted')},[]);return <Wrapped {...props}/>}}
const LoggedStudents=withLogger(StudentList),LoggedCourses=withLogger(CourseList);
export function Toggle({render}){const [visible,setVisible]=useState(false);return render({visible,toggle:()=>setVisible(x=>!x)})}
export class ClassLifecycle extends Component{
 state={count:0};componentDidMount(){console.log('class mounted')}componentDidUpdate(){console.log('class updated')}componentWillUnmount(){console.log('class unmounted')}
 render(){return <button onClick={()=>this.setState(s=>({count:s.count+1}))}>Class lifecycle: {this.state.count}</button>}
}
export function Lifecycle(){const [count,setCount]=useState(0);useEffect(()=>{console.log('effect mounted');return()=>console.log('effect cleanup')},[]);useEffect(()=>console.log('effect updated',count),[count]);return <button onClick={()=>setCount(c=>c+1)}>Effect lifecycle: {count}</button>}
function Events(){const ref=useRef(null),dom=useRef(null);const [text,setText]=useState(''),[result,setResult]=useState('');return <section><h2>Events and refs</h2><form onSubmit={e=>{e.preventDefault();setResult(ref.current.value)}}><input ref={ref} value={text} onChange={e=>setText(e.target.value)} placeholder="Type here"/><button type="button" onClick={()=>ref.current.focus()}>Focus</button><button type="button" onClick={()=>dom.current.scrollIntoView({behavior:'smooth'})}>Access DOM</button><button>Read value</button></form><p ref={dom}>Submitted: {result}</p><ClassLifecycle/> <Lifecycle/></section>}
const empty={studentName:'',rollNumber:'',email:'',department:'',gender:''};
export function RegistrationForm(){const [form,setForm]=useState(empty),[errors,setErrors]=useState({}),[submitted,setSubmitted]=useState(null);const optional=useRef(null);
 function submit(e){e.preventDefault();const issues=validateRegistration(form);setErrors(issues);if(!Object.keys(issues).length)setSubmitted({...form,note:optional.current.value})}
 return <section><h2>Reusable registration form</h2><form onSubmit={submit} noValidate>{Object.keys(empty).map(k=><label key={k}>{k}<input value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>{errors[k]&&<small className="error">{errors[k]}</small>}</label>)}<label>Optional note (uncontrolled)<input ref={optional}/></label><button>Submit</button></form>{submitted&&<pre>{JSON.stringify(submitted,null,2)}</pre>}</section>}
export default function Labs(){
 const [count,setCount]=useState(0),[query,setQuery]=useState(''),[marks,setMarks]=useState(['','','']),[selected,setSelected]=useState(null),[calc,setCalc]=useState(null);
 return <><h1>React practical exercises</h1><Welcome/><section><h2>Component composition (five students)</h2><input placeholder="Search students" value={query} onChange={e=>setQuery(e.target.value)}/><LoggedStudents students={initialStudents.filter(s=>s.studentName.toLowerCase().includes(query.toLowerCase()))}/><select onChange={e=>setSelected(initialStudents.find(s=>s.studentId===Number(e.target.value)))}><option value="">Select student</option>{initialStudents.map(s=><option key={s.studentId} value={s.studentId}>{s.studentName}</option>)}</select><StudentDetails student={selected}/></section>
 <section><h2>Counter: {count}</h2><button onClick={()=>setCount(c=>c+1)}>Increment</button> <button onClick={()=>setCount(c=>c-1)}>Decrement</button> <button onClick={()=>setCount(0)}>Reset</button><h2>Marks calculator</h2><form onSubmit={e=>{e.preventDefault();try{setCalc(calculateMarks(marks))}catch(err){setCalc({error:err.message})}}}>{marks.map((m,i)=><input aria-label={'Subject '+(i+1)} key={i} type="number" min="0" max="100" value={m} onChange={e=>setMarks(marks.map((x,j)=>i===j?e.target.value:x))}/>)}<button>Calculate</button></form>{calc&&<p>{calc.error||('Total: '+calc.total+' · Average: '+calc.average.toFixed(2)+' · '+calc.result)}</p>}</section><Events/><RegistrationForm/><section><h2>HOC and render props</h2><LoggedCourses/><Toggle render={({visible,toggle})=><><button onClick={toggle}>Toggle result</button>{visible&&<p>Render prop passes state and actions to a child function.</p>}</>}/></section></>
}
