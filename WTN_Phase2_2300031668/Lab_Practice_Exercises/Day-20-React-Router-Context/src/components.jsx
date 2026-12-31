import React from 'react';
export const initialStudents=[
 {studentId:1,studentName:'Asha Rao',department:'CSE',marks:89},{studentId:2,studentName:'Ravi Kumar',department:'ECE',marks:76},{studentId:3,studentName:'Meera Devi',department:'CSE',marks:94},{studentId:4,studentName:'Arjun Singh',department:'MECH',marks:68},{studentId:5,studentName:'Nila Patel',department:'IT',marks:82}
];
export function StudentCard({studentId,studentName,department,marks}){return <article className="student-card"><small>#{studentId}</small><h3>{studentName}</h3><p>{department} · {marks} marks</p></article>}
export function StudentDetails({student}){return student?<StudentCard {...student}/>:<p>Select a student</p>}
export function StudentList({students=initialStudents}){return <div className="cards">{students.map(s=><StudentCard key={s.studentId} {...s}/>)}</div>}
export function CourseList(){return <ul><li>Java</li><li>Web Development</li><li>Databases</li></ul>}
