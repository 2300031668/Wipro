// Test the pure view builders without emulating navigation or a browser.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../Frontend/app.js','utf8');
const root={},modal={showModal(){}},document={querySelector:s=>s==='#root'?root:s==='dialog'?modal:{},addEventListener(){}};
const test=()=>{
 const unsafe='<img src=x onerror=alert(1)>';
 const c={id:'java',art:'java',title:'Java',owner:'t',description:unsafe,category:'Coding',state:'Published'};
 const s={id:'s',name:'Maya',role:'student',email:'s@demo.test'};
 const t={id:'t',name:'Ali',role:'instructor'};
 const a={id:'a',name:'Admin',role:'admin'};
 state={courses:[c],me:s,people:[t,s,a],reviews:[],awards:[],enrollments:[{uid:'s',cid:'java',percent:'50',completed:1,total:2,done:'lesson1'}]};
 detail={lessons:[{id:'lesson1',title:'Methods',body:unsafe}],items:[{kind:'quiz',id:'test',title:'Quiz',count:1,q0:'Select',a0:'One',b0:'Two',c0:'Three'}],results:[]};
 for(const me of [s,t,a]){
  state.me=me;student=me===s;admin=me===a;current=null;
  for(page of ['home','account','courses',...(student?['awards','catalog']:['progress']),...(admin?['users']:[])]){
   render();assert.ok(root.innerHTML.includes('Sign out'));assert.ok(!root.innerHTML.includes(unsafe));
  }
  current=c;
  for(tab of ['lessons','assessments','reviews','progress']){
   render();assert.ok(!root.innerHTML.includes(unsafe));
   assert.equal(root.innerHTML.includes('Get certificate'),false);
   if(tab==='assessments')assert.equal(root.innerHTML.includes('Submit quiz'),student);
  }
 }
 student=true;admin=false;state.me=s;state.enrollments[0].percent='100';tab='lessons';render();
 assert.ok(root.innerHTML.includes('Get certificate'));
 assert.ok(certificate({id:'code',name:s.name,title:c.title,date:'2026-12-27'}).includes('Print / Save PDF'));
 courseForm(c);assert.ok(!modal.innerHTML.includes(unsafe));
 login();assert.ok(root.innerHTML.includes('Welcome back'));
 login(true);assert.ok(root.innerHTML.includes('Account type'));
 console.log('PASS: role views, escaped content, registration and certificate controls');
};
vm.runInNewContext(src.slice(0,src.lastIndexOf('refresh().catch'))+'\n('+test.toString()+')()', {document,window:{},console,assert,URLSearchParams});
