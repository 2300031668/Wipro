import React,{useState,useEffect,useRef,Component} from 'react';
export class ClassLifecycle extends Component{
 state={count:0};componentDidMount(){console.log('class mounted')}componentDidUpdate(){console.log('class updated')}componentWillUnmount(){console.log('class unmounted')}
 render(){return <button onClick={()=>this.setState(s=>({count:s.count+1}))}>Class lifecycle: {this.state.count}</button>}
}
export function Lifecycle(){const [count,setCount]=useState(0);useEffect(()=>{console.log('effect mounted');return()=>console.log('effect cleanup')},[]);useEffect(()=>console.log('effect updated',count),[count]);return <button onClick={()=>setCount(c=>c+1)}>Effect lifecycle: {count}</button>}
function Events(){const ref=useRef(null),dom=useRef(null);const [text,setText]=useState(''),[result,setResult]=useState('');return <section><h2>Events and refs</h2><form onSubmit={e=>{e.preventDefault();setResult(ref.current.value)}}><input ref={ref} value={text} onChange={e=>setText(e.target.value)} placeholder="Type here"/><button type="button" onClick={()=>ref.current.focus()}>Focus</button><button type="button" onClick={()=>dom.current.scrollIntoView({behavior:'smooth'})}>Access DOM</button><button>Read value</button></form><p ref={dom}>Submitted: {result}</p><ClassLifecycle/> <Lifecycle/></section>}

export default function App(){const [show,setShow]=useState(true);return <main><h1>Events, refs and lifecycle</h1><button onClick={()=>setShow(x=>!x)}>{show?'Unmount examples':'Mount examples'}</button>{show&&<Events/>}</main>}
