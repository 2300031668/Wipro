import React from 'react';
export const initialStudents=[
 {studentId:1,studentName:'Asha Rao',department:'CSE',marks:89},{studentId:2,studentName:'Ravi Kumar',department:'ECE',marks:76},{studentId:3,studentName:'Meera Devi',department:'CSE',marks:94},{studentId:4,studentName:'Arjun Singh',department:'MECH',marks:68},{studentId:5,studentName:'Nila Patel',department:'IT',marks:82}
];

export function Header(){return <header><strong>Student Management</strong></header>}
export function Footer(){return <footer>Wipro TalentNext</footer>}
export function StudentCard({student,onSelect}){return <article className="student-card"><h3>{student.studentName}</h3><p>#{student.studentId} · {student.department} · {student.marks} marks</p><button onClick={()=>onSelect(student)}>View details</button></article>}
export function StudentList({onSelect}){return <section><h2>Five students</h2><div className="cards">{initialStudents.map(s=><StudentCard key={s.studentId} student={s} onSelect={onSelect}/>)}</div></section>}
export function StudentDetails({student}){return <section><h2>Selected student</h2><p>{student.studentName}, {student.department}, marks: {student.marks}</p></section>}
