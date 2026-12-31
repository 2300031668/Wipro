import React,{useState,useRef} from 'react';
import {validateRegistration} from './validation.js';
const empty={studentName:'',rollNumber:'',email:'',department:'',gender:''};
export function RegistrationForm(){const [form,setForm]=useState(empty),[errors,setErrors]=useState({}),[submitted,setSubmitted]=useState(null);const optional=useRef(null);
 function submit(e){e.preventDefault();const issues=validateRegistration(form);setErrors(issues);if(!Object.keys(issues).length)setSubmitted({...form,note:optional.current.value})}
 return <section><h2>Reusable registration form</h2><form onSubmit={submit} noValidate>{Object.keys(empty).map(k=><label key={k}>{k}<input value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>{errors[k]&&<small className="error">{errors[k]}</small>}</label>)}<label>Optional note (uncontrolled)<input ref={optional}/></label><button>Submit</button></form>{submitted&&<pre>{JSON.stringify(submitted,null,2)}</pre>}</section>}

export default function App(){return <main><h1>Controlled and uncontrolled forms</h1><RegistrationForm/></main>}
