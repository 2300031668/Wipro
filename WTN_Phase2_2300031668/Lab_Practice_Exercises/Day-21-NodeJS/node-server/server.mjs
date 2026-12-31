import http from 'node:http';
export const students=[{studentId:1,studentName:'Asha Rao',department:'CSE',marks:89},{studentId:2,studentName:'Ravi Kumar',department:'ECE',marks:76}];
export const server=http.createServer((req,res)=>{
 res.setHeader('Content-Type','application/json');
 if(req.method==='GET'&&req.url==='/students'){res.end(JSON.stringify(students));}
 else if(req.method==='GET'&&/^\/students\/\d+$/.test(req.url)){const s=students.find(x=>x.studentId===Number(req.url.split('/').pop()));res.statusCode=s?200:404;res.end(JSON.stringify(s||{message:'Not found'}));}
 else{res.statusCode=404;res.end(JSON.stringify({message:'Route not found'}));}
});
if(process.argv[1]&&import.meta.url===new URL('file://'+process.argv[1]).href)server.listen(3001,()=>console.log('Node server: http://localhost:3001/students'));
