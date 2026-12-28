'use strict';
const $=s=>document.querySelector(s), root=$('#root'), modal=$('dialog');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 award:'M8 14 6 22l6-3 6 3-2-8 M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 users:'M15 21v-2a6 5 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3 0 7m1 4q4 1 4 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 chart:'M5 20V10m7 10V4m7 16v-7',
 out:'M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4',
 right:'M3 12h17m-7-7 7 7-7 7',check:'m4 12 5 5L20 6',
 plus:'M4 12h16M12 4v16',user:'M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M3 21a9 6 0 0 1 18 0',
 refresh:'M20 9A8.5 8.5 0 1 0 20 16M20 4v6h-6'
};
const icon=k=>k? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`:'';
const brand=`<div class="brand"><svg viewBox="0 0 44 44" aria-hidden="true"><g transform="rotate(-36 22 22)" stroke="currentColor" stroke-width="3.3" fill="none"><circle cx="22" cy="22" r="14"/><ellipse cx="22" cy="22" rx="22" ry="6"/></g><circle cx="35" cy="8" r="4.4" fill="#e46937"/></svg>Orbit</div>`;
let printNumber=0;
// Layered landscapes, drawn as inline vector prints.
function art(kind='java',wide=false){
 const palette=({java:['#c1dbed','#86aeca','#477ba1','#235275','#102e4b','#fff5d1'],
 sql:['#ffdcaa','#eda373','#cd674a','#963e35','#502937','#fff3cf'],
 web:['#cce4d2','#8dbca9','#538e83','#27625b','#163f42','#ffefc4'],
 orbit:['#dfd9ed','#b2a9d3','#8377ac','#4c487c','#2c2d53','#ffebbc']})[kind]||[];
 const [sky,far,mid,shore,ink,sun]=palette;
 const key='print'+(++printNumber),w=wide?920:520,shift=w-520;
 const ridge=(n,y,h,k,color)=>`<path fill="${color}" d="M0 330 ${Array.from({length:n+1},(_,i)=>{let x=i*520/n;return 'L'+x.toFixed(1)+' '+(y-h*(.54*Math.cos(x/49+k)+.27*Math.sin(x/20+k)+.14*Math.cos(x/8)+.065*Math.sin(4*x))+5*Math.sin(x)).toFixed(1)}).join(' ')} L520 330Z"/>`;
 const pine=(x,y,h)=>`<g transform="translate(${x} ${y}) scale(${h/100})" fill="${ink}"><path d="M-1 0v-80h2V0Z M0-100l8 24-4-2 10 18-7-3 11 20-9-4 14 22-12-4 16 20-26-6-26 6 14-20-10 3 13-19-10 4 12-23-8 5 10-20-5 2Z"/></g>`;
 const trees=Array.from({length:22},(_,i)=>pine(363+i*8,280-i*2.3,25+i*3.7+26*Math.sin(i*4.4))).join('');
 return `<svg class="print" viewBox="0 0 ${w} 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="${key}"><stop stop-color="${sky}" offset="0"/><stop stop-color="${sky}" stop-opacity="0" offset="1"/></linearGradient><filter id="${key}f"><feTurbulence type="fractalNoise" baseFrequency=".53" numOctaves="3" stitchTiles="stitch"/></filter></defs>
 <rect width="${w}" height="310" fill="${sky}"/><g transform="translate(${shift} 0)">
 <circle cx="320" cy="95" r="56" fill="${sun}"/>
 <g fill="none" stroke="${ink}" stroke-width="2"><path d="M154 67q9-2 15 6 4-10 14-12m19 27q6-2 11 4 4-7 10-8m-37-37q6-2 11 4 4-7 10-8"/></g>
 ${ridge(170,144,50,1,far)}${ridge(158,175,52,4,mid)}
 <path fill="${shore}" d="M0 155q55 9 97 23l100 17h-197zm520-39-105 49-98 19-54 11h257z"/>
 <path fill="${far}" d="M0 195h520v115H0z"/>
 ${Array.from({length:64},(_,i)=>`<path stroke="${i%3?sky:mid}" opacity=".7" stroke-width="1.5" d="M${(i*167)%525} ${198+i*1.8}h${10+i%13*4}"/>`).join('')}
 ${kind==='sql'?`<g fill="${shore}">${Array.from({length:19},(_,i)=>`<rect x="${i*29}" y="${154+35*Math.cos(i*2.4)}" width="28" height="100"/>`).join('')}</g>
 <path fill="${ink}" d="M0 225h55v-70h33v45h32v-75h45v86h55v-64h18v-35h18V89h6v23h20v35h14v50h24v-31h42v40h55v-83h33v67h70v120H0Z"/>
 ${Array.from({length:12},(_,i)=>`<path stroke="${sun}" stroke-width="4" stroke-dasharray="6 6" d="M${i*42+10} 237h30m-24 12h18m-18 13h30"/>`).join('')}
 <path d="M130 146h26m-26 11h26m-26 11h26m82 4h43m-43 12h43m-43 12h43m-43 12h43m142-62h16m-16 16h16" stroke="${sun}" stroke-width="6" stroke-dasharray="6 4"/>`:
 kind==='web'?`<path d="M0 288l144-45 107 23 129-41 140-55v140H0Z" fill="${shore}"/><path d="M0 301q100-60 220-26T520 200v110H0Z" fill="${ink}"/>
 <g transform="translate(305 76)"><path fill="#fff7db" d="M-17 145-8 39H19L32 145Z"/><path d="M-10 65h32l2 19h-36zm-5 45h42l2 18h-45Z" fill="#bc5539"/><path d="M-15 38h42v7h-42zm0-21 20-15 22 15Z" fill="${ink}"/><path d="M-7 19h25v18H-7Z" stroke="${ink}" stroke-width="4" fill="${sun}"/></g>
 ${trees}`:` <g transform="translate(235 238)"><path d="M-21 0h42l-8 7h-26Z" fill="${ink}"/><path d="M-16-4 1-43v39zm20 0v-32L17-4" fill="#fff9e7"/><path d="M1-46V0" stroke="${ink}" stroke-width="2"/></g>
 <path d="M520 216Q389 250 347 266L170 310h350z" fill="${ink}"/>${trees}
 <path d="M0 214q105 48 180 56L354 310H0Z" fill="${shore}"/>
 ${Array.from({length:14},(_,i)=>pine(i*9,267+i*2,125-i*6+19*Math.cos(i*2))).join('')}
`}
 </g>${wide?`<rect width="440" height="310" fill="${sky}"/><rect x="438" width="238" height="310" fill="url(#${key})"/>`:''}
 <rect width="100%" height="100%" opacity=".14" filter="url(#${key}f)" style="mix-blend-mode:multiply"/></svg>`;
}
const btn=(label,action,arg='',cls='',symbol='')=>`<button type="button" class="${cls}" data-act="${action}" data-arg="${esc(arg)}">${icon(symbol==="right"?"":symbol)}${esc(label)}</button>`;
const field=(label,key,type='text',val='',max=120,required=true)=>`<label>${label}<input type="${type}" name="${key}" value="${esc(val)}" maxlength="${max}" ${required?'required':''} ${type==='password'?'minlength="8"':''}></label>`;
const area=(label,key,val='',max=5000,required=true)=>`<label>${label}<textarea name="${key}" maxlength="${max}" ${required?'required':''}>${esc(val)}</textarea></label>`;
const select=(label,key,options,val='')=>`<label>${label}<select name="${key}">${options.map(([v,l])=>`<option value="${v}" ${v==val?'selected':''}>${l}</option>`).join('')}</select></label>`;
const form=(op,body,label)=>`<form data-op="${op}">${body}<div class="error" role="alert"></div><button>${label}</button></form>`;
const tag=(s,cls='')=>`<span class="tag ${cls}">${esc(s)}</span>`;
const panel=s=>`<div class="panel">${s}</div>`;
const empty=s=>panel(`<span class="muted">${s}</span>`);
const section=(title,action='')=>`<div class="between section"><h2>${esc(title)}</h2>${action}</div>`;
const bar=e=>`<div><div class="between"><small>${e.completed} of ${e.total} complete</small><b>${e.percent}%</b></div><div class="bar"><i style="width:${e.percent}%"></i></div></div>`;
let state,detail,current,tab,page,student,admin,timer,serial=0;
const person=id=>state.people.find(p=>p.id===id)?.name||'Member';
const enrolled=id=>state.enrollments.find(e=>e.cid===id);
const members=id=>state.enrollments.filter(e=>e.cid===id);
const reviews=id=>state.reviews.filter(e=>e.cid===id);
const award=id=>state.awards.find(a=>a.cid===id);
function toast(s){
 clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',4000);
}
async function api(action,data={},binary=null){
 const res=await fetch('/api/'+action,{method:'POST',headers:{'X-Orbit':'1'},body:binary||new URLSearchParams(data)});
 const r=await res.json();
 if(!res.ok){
  if(['Sign in again','Account suspended'].includes(r.error)){modal.close();state=null;login();}
  throw Error(r.error);
 }
 return r;
}
function popup(title,body){
 modal.innerHTML=`<div class="between"><h2>${esc(title)}</h2>${btn('Close','close','','light')}</div><hr>${body}`;
 modal.showModal();
}
function login(register=false){
 root.innerHTML=`<div class="login"><section class="intro">${brand}${art()}<div><p class="eyebrow">Course portal</p><h1>Orbit LMS</h1><p>Access your courses, assignments and grades.</p></div></section>
 <section class="auth"><h1>${register?'Create account':'Welcome back'}</h1><p>${register?'Choose how you’ll use Orbit.':'Sign in to your learning workspace.'}</p>
 ${form(register?'register':'login',(register?field('Full name','name','text','',70)+select('Account type','role',[['student','Student'],['instructor','Instructor']]):'')+field('Email address','email','email','',160)+field('Password · 8+ characters','password','password','',128),register?'Create account':'Sign in')}
 ${btn(register?'Already registered? Sign in':'New to Orbit? Create an account',register?'login':'register','','link')}
 ${register?'':`<hr><p class="eyebrow">Local practice accounts</p><div class="row">${['Student','Instructor','Admin'].map(r=>btn(r,'demo',r.toLowerCase(),'light')).join('')}</div>`}
 <hr>${btn('Verify a certificate','verify','','link','award')}</section></div>`;
}
let focusDetail,activityId;
const initial=name=>esc(name.split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase());
function shell(body){
 const me=state.me;
 const menu=[['home','Overview'],['courses',student?'My courses':'Courses'],...(student?[['catalog','Catalog'],['awards','Certificates']]:[['progress','Progress']]),...(admin?[['users','Users']]:[])];
 const active=current?'courses':page==='certificate'?'awards':page;
 root.innerHTML=`<div class="top"><header>${brand}<nav>${menu.map(([id,label])=>btn(label,'go',id,active===id?'current':'')).join('')}</nav>
 <div class="tools">${state.isOwner?`<select id="workspace" aria-label="Workspace">${['student','instructor','admin'].map(r=>`<option value="${r}" ${r===me.role?'selected':''}>${r[0].toUpperCase()+r.slice(1)}</option>`).join('')}</select>`:tag(me.role)}
 <button class="avatar" data-act="profile" aria-label="Account menu">${initial(me.name)}</button></div></header></div>
 <main><div class="wrap">${body}</div></main><footer class="foot"><div class="row"><b>Orbit</b><span>Learning management system</span></div><div class="row">${btn('My profile','go','account','link')}${btn('Sign out','logout','','link')}</div></footer>`;
}
function profileMenu(){
 popup('Account',`<h3>${esc(state.me.name)}</h3><p>${esc(state.me.email)}</p><div class="stack">${btn('My profile','go','account','light','user')}${btn('Sign out','logout','','light','out')}</div>`);
}
function card(c){
 let e=student&&enrolled(c.id),rs=reviews(c.id);
 const rating=rs.length?'★ '+(rs.reduce((sum,r)=>sum+Number(r.stars),0)/rs.length).toFixed(1):'No ratings';
 const open=!!e||!student;
 return `<article class="card"><div class="cover">${art(c.art)}</div><div class="inside">
 <div class="between"><small>${esc(c.category)}</small><small>${rating==='No ratings'?'':rating}</small></div><h3>${esc(c.title)}</h3>
 ${e?bar(e):student?`<p>${esc(c.description)}</p>`:`<div class="between">${tag(c.state,c.state==='Published'?'good':'warn')}<small>${members(c.id).length} enrolled</small></div>`}
 <div class="byline between"><small>${esc(person(c.owner))}</small>${btn(open?(student?'Open course':'Manage course'):'Enroll now',open?'go':'enroll',open?'course/'+c.id:c.id,'link')}</div></div></article>`;
}
const cards=arr=>arr.length?`<div class="grid ${arr.length===2?"duo":""}">${arr.map(card).join('')}</div>`:empty('No courses here yet.');
const newCourse=()=>btn('New course','new','','','plus');
const featured=s=>s.courses.find(c=>s.enrollments.some(e=>e.cid===c.id&&e.percent!=='100'))||s.courses.find(c=>s.enrollments.some(e=>e.cid===c.id));
function dashboard(){
 const {me,courses,enrollments,awards}=state;
 const date=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
 const heading=`<div class="between welcome"><div><p>${date}</p><h1>Welcome, ${esc(me.name.split(/\s+/)[0])}</h1></div><div class="row">${btn('Refresh','refresh','','ghost','refresh')}${student?btn('Browse courses','go','catalog','light','grid'):newCourse()}</div></div>`;
 const c=featured(state);
 if(student&&c&&focusDetail){
  const e=enrolled(c.id),done=(e.done||'').split(','),d=focusDetail;
  const tasks=[...d.lessons,...d.items].map(t=>{
   const r=d.results.find(r=>r.item===t.id),lesson=t.kind==='lesson';
   const passed=lesson?done.includes(t.id):Number(r?.score)>=60;
   return {...t,lesson,passed,waiting:r&&r.score==null,status:passed?'Complete':r&&r.score==null?'In review':r?'Retry':({lesson:'Lesson',quiz:'Quiz',task:'Assignment'})[t.kind]};
  });
  const queue=tasks.filter(t=>!t.passed),next=queue.find(t=>!t.waiting);
  const upcoming=queue.length?queue:tasks;
  const suggested=courses.filter(c=>!enrolled(c.id));
  return heading+`<div class="study"><section class="feature tone-${c.art}">${art(c.art,true)}<div class="copy">
  <div class="eyebrow">${e.percent==='100'?'Course complete':'Continue learning'}</div><h2>${esc(c.title)}</h2>
  <p>${esc(next?.title||(queue.length?'Waiting for a grade':'Course overview'))}</p>${bar(e)}
  ${btn(next?(next.lesson?'Resume course':'Open assessments'):'Open course','go','course/'+c.id+(next&&!next.lesson?'/assessments':''))}</div></section>
  <section class="agenda"><div class="between"><h2>${queue.length?'Up next':'Course outline'}</h2><small>${queue.length?queue.length+' left':''}</small></div>
  ${upcoming.slice(0,3).map(t=>`<button class="entry" data-act="activity" data-arg="${t.id}"><span class="tile ${t.kind}">${icon(t.passed?'check':t.lesson?'book':t.kind==='quiz'?'grid':'chart')}</span><span><small>${t.status}</small><b>${esc(t.title)}</b></span></button>`).join('')||'<p>No activities yet.</p>'}
  ${upcoming.length>3?btn('View assessments','go','course/'+c.id+'/assessments','link'):''}</section></div>
  ${section(suggested.length?'Explore courses':'My courses',btn('View all','go',suggested.length?'catalog':'courses','link'))}${cards((suggested.length?suggested:courses).slice(0,3))}`;
 }
 if(student)return heading+section('Choose your first course')+cards(courses);
 const complete=enrollments.filter(e=>e.percent==='100').length;
 const pending=focusDetail||[];
 return heading+`<div class="desk"><div><h2>Teaching overview</h2><p>${courses.length} course${courses.length===1?'':'s'} · ${enrollments.length} enrollment${enrollments.length===1?'':'s'} · ${complete} completion${complete===1?'':'s'}</p></div>${btn('Learner progress','go','progress','light','chart')}</div>`+
 section('To grade')+(pending.length?panel(pending.map(r=>`<div class="between work"><div><b>${esc(r.title)}</b><br><small>${esc(person(r.uid))} · ${r.date} · ${esc(r.course)}</small></div>${btn('Review','go','course/'+r.cid+'/assessments','light')}</div>`).join('')):empty('No assignments are waiting for a grade.'))+
 section('Your courses',btn('View all','go','courses','link'))+cards(courses.slice(0,3));
}
function courseForm(c={}){
 popup(c.id?'Edit course':'New course',form('save',field('Course title','title','text',c.title,100)+field('Category','category','text',c.category,40)+area('Description','description',c.description,1600)+select('Visibility','state',[['Draft','Draft · staff only'],['Published','Published · open for enrollment'],['Archived','Archived · hide and retain records']],c.state),'Save course'));
}
const upload=`<label>Optional attachment<input type="file" name="attachment" accept=".mp4,.webm,.pdf,.txt,.doc,.docx,.ppt,.pptx,.csv,.java"><small>MP4, WebM, PDF, Word, PowerPoint, TXT, CSV or Java · up to 100 MiB</small></label>`;
function attachment(r){
 if(!r.file)return '';
 const url='/file?'+new URLSearchParams({cid:current.id,file:r.file});
 return `<div class="stack">${r.type.startsWith('video')?`<video controls preload="metadata" src="${esc(url)}"></video>`:''}<a class="btn" download="${esc(r.filename)}" href="${esc(url)}">Download ${esc(r.filename)}</a></div>`;
}
function lessons(){
 const done=(enrolled(current.id)?.done||'').split(',');
 const first=detail.lessons.find(l=>!done.includes(l.id));
 return section('Lessons',student?'':btn('Add lesson','lesson','','','plus'))+`<div class="stack">${detail.lessons.map((l,i)=>`<details id="item-${l.id}" class="panel" ${student&&(activityId?activityId===l.id:first===l)?'open':''}><summary>${i+1}. ${esc(l.title)} ${student&&done.includes(l.id)?tag('Complete','good'):''}</summary>
 <div class="stack"><div class="pre">${esc(l.body)}</div>${attachment(l)}${student&&!done.includes(l.id)?btn('Mark complete','finish',l.id,'','check'):''}</div></details>`).join('')||empty('No lessons have been added.')}</div>`;
}
function question(i){
 return `<fieldset><legend>Question ${i+1}</legend>${field('Prompt','q'+i,'text','',500)}${['a','b','c'].map(k=>field('Option '+k.toUpperCase(),k+i,'text','',500)).join('')}${select('Correct option','key'+i,[[0,'A'],[1,'B'],[2,'C']])}</fieldset>`;
}
const hidden=(name,value)=>`<input type="hidden" name="${name}" value="${esc(value)}">`;
function resultView(r){
 if(!r)return '';
 return `<div class="stack"><div class="between"><b>${esc(person(r.uid))}</b>${r.score==null?tag('Awaiting review','warn'):tag(r.score+'% · '+(+r.score>=60?'Passed':'Try again'),+r.score>=60?'good':'warn')}</div>
 <small>Attempt ${r.attempt} · ${r.date}</small>${r.answer?`<div class="pre">${esc(r.answer)}</div>`:''}${attachment(r)}
 ${r.feedback?`<p class="pre">${esc(r.feedback)}</p>`:''}${!student&&r.score==null?form('grade',hidden('result',r.id)+'<label>Score out of 100<input type="number" name="score" min="0" max="100" required></label>'+area('Feedback (optional)','feedback','',2000,false),'Send grade'):''}</div>`;
}
function assessment(item){
 const quiz=item.kind==='quiz',results=detail.results.filter(r=>r.item===item.id),r=results[0];
 const can=student&&(!r||(r.score!=null&&+r.score<60));
 const questions=quiz?Array.from({length:+item.count},(_,i)=>`<fieldset><legend>${i+1}. ${esc(item['q'+i])}</legend>${['a','b','c'].map((k,j)=>`<label class="option">${can?`<input type="radio" name="choice${i}" value="${j}" required>`:''}${esc(item[k+i])}</label>`).join('')}</fieldset>`).join(''):'';
 return panel(`<div id="item-${item.id}" class="between">${tag(quiz?'Quiz':'Assignment')}<small>Pass mark 60%</small></div><br><h3>${esc(item.title)}</h3>
 ${quiz?'':`<p class="pre">${esc(item.body)}</p>`}
 ${!student&&quiz?`<details><summary>Preview questions</summary>${questions}</details>`:''}
 ${!student&&!results.length?'<p>No submissions yet.</p>':''}
 ${results.map(r=>'<hr>'+resultView(r)).join('')}
 ${can?'<hr>'+form(quiz?'attempt':'submit',hidden('item',item.id)+(quiz?questions:area('Your answer','answer','',30000,false)+upload),quiz?'Submit quiz':'Submit assignment'):''}`);
}
function assessments(){
 return section('Assessments',student?'':`<div class="row">${btn('Assignment','task','','light','plus')}${btn('Quiz','quiz','','','plus')}</div>`)+`<div class="stack">${detail.items.map(assessment).join('')||empty('No assessments yet.')}</div>`;
}
function feedback(){
 const rs=reviews(current.id),mine=rs.find(r=>r.uid===state.me.id);
 return section('Course reviews')+`<div class="stack">${student?panel(form('review',select('Rating','stars',[5,4,3,2,1].map(n=>[n,'★'.repeat(n)]),mine?.stars)+area('Your review','comment',mine?.comment,1200),mine?'Update review':'Post review')):''}
 ${rs.map(r=>panel(`<div class="between"><b>${esc(person(r.uid))}</b>${tag('★'.repeat(+r.stars),'warn')}</div><p class="pre">${esc(r.comment)}</p><small>${r.date}</small>`)).join('')||empty('No ratings yet.')}</div>`;
}
function progress(arr){
 return `<div class="stack">${arr.map(e=>panel(`<div class="between"><h3>${esc(person(e.uid))}</h3><small>Enrolled ${e.date}</small></div><p>${esc(state.courses.find(c=>c.id===e.cid).title)}</p>${bar(e)}`)).join('')||empty('No enrollments yet.')}</div>`;
}
function course(){
 const c=current,e=enrolled(c.id),cert=award(c.id);
 const tabs=[['lessons','Lessons'],['assessments','Assessments'],['reviews','Reviews'],...(!student?[['progress','Learners']]:[])];
 const pending=detail.results.filter(r=>r.score==null).length;
 return `${btn('All courses','go','courses','link')}<div class="between"><h1>${esc(c.title)}</h1>${student?'':btn('Edit course','edit','','light')}</div>
 <p class="pre">${esc(c.description)}</p><div class="row">${tag(c.category)} <small>By ${esc(person(c.owner))}</small>${student?'':tag(c.state)}</div><br>
 ${student?panel(bar(e)+`<div class="between"><small>Complete every lesson and pass each assessment with 60% or more.</small>${cert?btn('View certificate','go','certificate/'+cert.id):e.percent==='100'?btn('Get certificate','issue','','accent','award'):''}</div>`):`<div class="row">${tag(members(c.id).length+' enrolled')}${pending?btn(pending+' awaiting review','go','course/'+c.id+'/assessments','light'):''}</div>`}
 <div class="tabs">${tabs.map(([id,name])=>btn(name,'go','course/'+c.id+'/'+id,tab===id?'chosen':'')).join('')}</div>
 ${tab==='assessments'?assessments():tab==='reviews'?feedback():tab==='progress'&&!student?progress(members(c.id)):lessons()}`;
}
function certificate(a){
 return `<div class="between noPrint">${btn('All certificates','go','awards','link')}${btn('Print / Save PDF','print')}</div>
 <section class="certificate">${brand}<div class="seal">${icon('award')}</div><div class="eyebrow">Certificate of completion</div><h1>${esc(a.name)}</h1><p>has successfully completed all required activities in</p><h2>${esc(a.title)}</h2><br><div>Issued on ${a.date}</div><small>Credential ID · ${a.id}</small></section>`;
}
function render(){
 const {me,courses,people,awards}=state;
 if(current)return shell(course());
 if(page==='account')return shell(`<h1>My profile</h1>${panel(`<p>${esc(me.email)} · ${me.role}</p>${form('rename',field('Display name','name','text',me.name,70),'Save name')}`)}${section('Credentials')}${btn('Verify a certificate','verify','','light','award')}`);
 if(page==='users'&&admin)return shell(`<h1>Users</h1><div class="stack">${people.map(p=>panel(`<div class="between"><div><b>${esc(p.name)}</b> ${tag(p.role)}<br><small>${esc(p.email)}</small></div>${p.role==='admin'?'':btn(p.active==='true'?'Suspend':'Reactivate','toggle',p.id,'light')}</div>`)).join('')}</div>`);
 if(page==='progress'&&!student)return shell('<h1>Learner progress</h1>'+progress(state.enrollments));
 if(page==='awards'&&student)return shell(`<h1>Certificates</h1><div class="stack">${awards.map(a=>panel(`<div class="between"><div><h3>${esc(a.title)}</h3><small>Issued ${a.date}</small></div>${btn('View certificate','go','certificate/'+a.id,'','award')}</div>`)).join('')||empty('Finish a course and select Get certificate on its course page.')}</div>`);
 if(page==='certificate'){
  const a=awards.find(a=>a.id===location.hash.split('/')[1]);
  if(a)return shell(certificate(a));
 }
 if(page==='catalog'||page==='courses'){
  const list=student&&page==='courses'?courses.filter(c=>enrolled(c.id)):courses;
  shell(`<div class="between"><h1>${student?(page==='catalog'?'Browse courses':'My courses'):'Courses'}</h1>${student?btn(page==='courses'?'Browse courses':'My courses','go',page==='courses'?'catalog':'courses','light'):newCourse()}</div><br><input type="search" aria-label="Search courses" placeholder="Search by title, subject or instructor"><div id="courses">${cards(list)}</div>`);
  $('input[type=search]').oninput=e=>$('#courses').innerHTML=cards(list.filter(c=>[c.title,c.category,person(c.owner)].join(' ').toLowerCase().includes(e.target.value.trim().toLowerCase())));
  return;
 }
 shell(dashboard());
}
async function refresh(reset=false){
 const ticket=++serial;
 let [p,id,t]=location.hash.slice(1).split('/');
 const s=await api('home');
 const c=p==='course'&&s.courses.find(c=>c.id===id);
 const d=c?await api('detail',{cid:c.id}):null;
 let focus=null;
 if(p==='home'||!p){
  if(s.me.role==='student'){
   const selected=featured(s);
   if(selected)focus=await api('detail',{cid:selected.id});
  }else{
   focus=[];
   for(let i=0;i<s.courses.length;i+=4){
    const parts=await Promise.all(s.courses.slice(i,i+4).map(async c=>{
     const d=await api('detail',{cid:c.id});
     return d.results.filter(r=>r.mode==='task'&&r.score==null).map(r=>({...r,course:c.title,title:d.items.find(t=>t.id===r.item)?.title}));
    }));
    focus.push(...parts.flat());
   }
  }
 }
 if(ticket!==serial)return;
 focusDetail=focus;
 state=s;page=p||'home';current=c;detail=d;tab=t||'lessons';
 student=s.me.role==='student';admin=s.me.role==='admin';
 render();if(reset)scrollTo(0,0);
 if(activityId){
  document.getElementById('item-'+activityId)?.scrollIntoView({block:'center'});
  activityId=null;
 }
}
function go(path){
 modal.close();if(location.hash==='#'+path)return refresh(true);
 location.hash=path;
}
function fail(e){
 if(e.message==='Sign in again')return;
 if(modal.open&&modal.querySelector('.error'))modal.querySelector('.error').textContent=e.message;
 else toast(e.message);
}
window.onhashchange=()=>{modal.close();if(state)refresh(true).catch(e=>{fail(e);if(state)go('home')})};
document.addEventListener('click',async event=>{
 const b=event.target.closest('[data-act]');if(!b||b.disabled)return;
 const {act,arg}=b.dataset;
 b.disabled=true;
 try{
  switch(act){
   case 'activity':{
    activityId=arg;
    go('course/'+featured(state).id+'/'+(focusDetail.lessons.some(t=>t.id===arg)?'lessons':'assessments'));break;
   }
   case 'profile':profileMenu();break;
   case 'go':await go(arg);break;
   case 'refresh':await refresh();break;
   case 'login':login();break;
   case 'register':login(true);break;
   case 'demo':await api('login',{email:arg+'@orbit.test',password:'Orbit123!'});await signedIn();break;
   case 'logout':modal.close();await api('logout');++serial;state=null;history.replaceState(null,'','/');login();break;
   case 'close':modal.close();break;
   case 'new':courseForm();break;
   case 'edit':courseForm(current);break;
   case 'enroll':await api('enroll',{cid:arg});go('course/'+arg);toast('Enrolled successfully');break;
   case 'finish':await api('finish',{cid:current.id,lesson:arg});await refresh();toast('Lesson completed');break;
   case 'lesson':popup('Add lesson',form('add',field('Lesson title','title')+area('Lesson notes','body','',30000,false)+upload,'Add lesson'));break;
   case 'task':popup('New assignment',form('addTask',field('Assignment title','title')+area('Instructions','body'),'Add assignment'));break;
   case 'quiz':popup('New quiz',form('addQuiz',field('Quiz title','title')+hidden('count',1)+'<div class="stack" id="questions">'+question(0)+'</div>'+btn('Add question','question','','light','plus')+btn('Remove last question','remove','','light'),'Publish quiz'));break;
   case 'question':case 'remove':{
    const count=$('[name=count]'),box=$('#questions');
    if(act==='question'&&+count.value<15)box.insertAdjacentHTML('beforeend',question(+count.value));
    if(act==='remove'&&+count.value>1)box.lastElementChild.remove();
    count.value=box.children.length;break;
   }
   case 'toggle':await api('toggle',{target:arg});await refresh();break;
   case 'issue':{const a=await api('issue',{cid:current.id});go('certificate/'+a.id);break;}
   case 'print':window.print();break;
   case 'verify':popup('Verify certificate',form('verify',field('Credential ID','code'),'Verify')+'<div id="verified"></div>');break;
  }
 }catch(e){fail(e)}finally{b.disabled=false}
});
async function signedIn(){
 history.replaceState(null,'','/#home');await refresh(true);
}
document.addEventListener('submit',async event=>{
 event.preventDefault();
 const f=event.target,op=f.dataset.op,data=Object.fromEntries(new FormData(f));
 const submit=f.querySelector('button:not([type])'),label=submit.textContent;
 if(submit.disabled)return;
 f.querySelector('.error').textContent='';submit.disabled=true;submit.textContent='Saving…';
 try{
  if(op==='verify'){
   $('#verified').textContent='';
   const a=await api(op,data);$('#verified').innerHTML=`<hr>${tag('Verified','good')}<h3>${esc(a.name)}</h3>${esc(a.title)} · ${a.date}`;return;
  }
  if(op==='register'||op==='login'){await api(op,data);await signedIn();return}
  if(current)data.cid=current.id;
  const file=data.attachment;delete data.attachment;
  if(file?.name){
   if(file.size>104857600)throw Error('Maximum file size is 100 MiB');
   submit.textContent='Uploading…';
   const uploaded=await api('upload?'+new URLSearchParams({cid:current.id,filename:file.name}),{},file);
   data.file=uploaded.id;
  }
  const r=await api(op,data);
  modal.close();
  if(op==='save'&&!current)go('course/'+r.id);
  else await refresh();
  toast(({grade:'Grade sent',submit:'Assignment submitted',attempt:'Quiz score: '+r.score+'%',review:'Review saved'})[op]||'Saved successfully');
 }catch(e){f.querySelector('.error').textContent=e.message}
 finally{submit.disabled=false;submit.textContent=label}
});
refresh().catch(e=>{if(!state)login();fail(e)});
