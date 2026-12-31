import React from 'react';
export const initialStudents=[
 {studentId:1,studentName:'Asha Rao',department:'CSE',marks:89},{studentId:2,studentName:'Ravi Kumar',department:'ECE',marks:76},{studentId:3,studentName:'Meera Devi',department:'CSE',marks:94},{studentId:4,studentName:'Arjun Singh',department:'MECH',marks:68},{studentId:5,studentName:'Nila Patel',department:'IT',marks:82}
];
export function Welcome(){return <section><h2>Welcome, {initialStudents[0].studentName}</h2><p>Student ID: 1 · Department: CSE</p></section>}
