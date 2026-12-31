import React,{createContext,useContext,useState} from 'react';
import {Link,Routes,Route,Navigate,Outlet} from 'react-router-dom';
import {StudentList,CourseList} from './components.jsx';
// Classroom-only auth context; real server-issued JWT is implemented in capstone.
export const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null);return <AuthContext.Provider value={{user,login:name=>setUser({name}),logout:()=>setUser(null)}}>{children}</AuthContext.Provider>}
function Protected(){return useContext(AuthContext).user?<Outlet/>:<Navigate to="/login" replace/>}
function Login(){const [name,setName]=useState('');const {login,user}=useContext(AuthContext);return user?<Navigate to="/students" replace/>:<form onSubmit={e=>{e.preventDefault();if(name.trim())login(name.trim())}}><label>Name<input required value={name} onChange={e=>setName(e.target.value)}/></label><button>Login</button></form>}
function Header(){const {user,logout}=useContext(AuthContext);return <header><nav><Link to="/">Home</Link><Link to="/students">Student Dashboard</Link><Link to="/courses">Courses</Link><Link to="/about">About</Link></nav>{user?<button onClick={logout}>Logout {user.name}</button>:<Link to="/login">Login</Link>}</header>}
export default function App(){return <AuthProvider><Header/><main><Routes><Route path="/" element={<h1>Home</h1>}/><Route path="/courses" element={<CourseList/>}/><Route path="/about" element={<p>React Router and Context API practical.</p>}/><Route path="/login" element={<Login/>}/><Route element={<Protected/>}><Route path="/students" element={<><h1>Protected Student Dashboard</h1><StudentList/></>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main></AuthProvider>}
