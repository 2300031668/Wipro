export function validateStudent(s){
 const errors={};
 if(!s.studentName?.trim()) errors.studentName='Student name is required';
 if(!s.department?.trim()) errors.department='Department is required';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email||'')) errors.email='Enter a valid email';
 if(s.marks===''||s.marks==null||!Number.isFinite(Number(s.marks))||Number(s.marks)<0||Number(s.marks)>100)errors.marks='Marks must be 0–100';
 return errors;
}
export function calculateMarks(values){
 const scores=values.map(Number);
 if(values.some(v=>v===''||v==null)||scores.some(v=>!Number.isFinite(v)||v<0||v>100)||!scores.length)throw new Error('Each score must be 0–100');
 const total=scores.reduce((a,b)=>a+b,0);
 return {total,average:total/scores.length,result:scores.every(x=>x>=40)?'Pass':'Fail'};
}
export function validateRegistration(s){
 const errors={};if(!s.studentName.trim())errors.studentName='Name is required';if(!/^[A-Za-z0-9-]{3,20}$/.test(s.rollNumber))errors.rollNumber='Use 3–20 letters, digits or hyphens';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email))errors.email='Invalid email';if(!s.department)errors.department='Select department';if(!s.gender)errors.gender='Select gender';return errors;
}
