"""Test the packaged server in an isolated working directory with Python 3.10+."""
import os, subprocess, tempfile, time, json, http.client
from urllib.parse import urlencode
from pathlib import Path
jar=Path(__file__).resolve().parents[1]/'OrbitLMS.jar'
port=8710
cookies={}
checks=0

def request(who,path,body=None,expect=200,headers=None):
    global checks
    h={'Cookie':cookies.get(who,''),'X-Orbit':'1'}
    h.update(headers or {})
    con=http.client.HTTPConnection('127.0.0.1',port,timeout=15)
    con.request('POST' if body is not None else 'GET',path,body,h)
    response=con.getresponse()
    data=response.read()
    if response.getheader('Set-Cookie'):cookies[who]=response.getheader('Set-Cookie').split(';')[0]
    con.close()
    assert response.status==expect,(path,response.status,data[:300])
    checks+=1
    return data

def api(who,action,expect=200,**fields):
    return json.loads(request(who,'/api/'+action,urlencode(fields).encode(),expect))

def upload(who,cid,name,body):
    return json.loads(request(who,'/api/upload?'+urlencode(dict(cid=cid,filename=name)),body))['id']

def start(tmp):
    p=subprocess.Popen(['java','-jar',str(jar),str(port)],cwd=tmp,env=dict(os.environ,ORBIT_NO_BROWSER='1'))
    for _ in range(200):
        if p.poll() is not None:raise RuntimeError('Startup failed')
        try:
            assert b'Orbit' in request('','/')
            return p
        except OSError:time.sleep(.15)
    p.terminate()
    raise RuntimeError('Startup timeout')

def stop(p):
    p.terminate()
    p.wait(timeout=15)
    time.sleep(.5)

def run():
    assert b'function dashboard' in request('','/app.js')
    assert b'@media print' in request('','/style.css')
    api('','home',400)
    password='Example#42'
    def register(who,role,status=200):
        api(who,'register',status,role=role,name='Test '+who,email=who+'@demo.test',password=password)
    register('bad','admin',400)
    register('teacher','instructor')
    register('teacher','instructor',400)
    register('alice','student')
    register('bob','student')
    api('admin','login',email='admin@orbit.test',password='Orbit123!')
    api('alice','save',400,title='Unauthorized',category='Test',state='Published',description='X')
    meta=dict(title='Java & SQL',category='Code',description='Café + 你好',state='Draft')
    cid=api('teacher','save',**meta)['id']
    api('alice','enroll',400,cid=cid)
    meta['state']='Published'
    api('teacher','save',cid=cid,**meta)
    api('teacher','save',400,cid='java',**meta)
    api('alice','detail',400,cid=cid)
    api('alice','enroll',cid=cid)
    api('alice','enroll',400,cid=cid)
    api('alice','issue',400,cid=cid)
    api('alice','add',400,cid=cid,title='Test',body='X')
    video=(jar.parent/'samples'/'Java-Methods.mp4').read_bytes()
    vid=upload('teacher',cid,'movie.mp4',video)
    lesson=api('teacher','add',cid=cid,title='Watch',file=vid)
    pdf=upload('teacher',cid,'guide.txt',(jar.parent/'samples'/'Java-Method-Notes.txt').read_bytes())
    doc=api('teacher','add',cid=cid,title='Read',file=pdf)
    file='/file?cid='+cid+'&file='
    request('bob',file+vid,expect=400)
    assert request('alice',file+vid,expect=206,headers={'Range':'bytes=3-1003'})==video[3:1004]
    assert request('alice',file+pdf)==(jar.parent/'samples'/'Java-Method-Notes.txt').read_bytes()
    api('alice','finish',400,cid=cid,lesson='lesson1')
    for l in [lesson,doc,doc]:api('alice','finish',cid=cid,lesson=l['id'])
    task=api('teacher','addTask',cid=cid,title='Assignment',body='Implement square')
    api('teacher','addQuiz',cid=cid,title='Test',count=2,q0='2+2',a0='4',b0='3',c0='6',key0=0,q1='3+3',a1='4',b1='3',c1='6',key1=2)
    d=api('alice','detail',cid=cid)
    quiz=d['items'][1]
    assert 'key0' not in quiz
    assert api('alice','attempt',cid=cid,item=quiz['id'],choice0=0,choice1=1)['score']=='50'
    assert api('alice','attempt',cid=cid,item=quiz['id'],choice0=0,choice1=2)['score']=='100'
    private=upload('alice',cid,'solution.java',b'class Square {}')
    sub=api('alice','submit',cid=cid,item=task['id'],file=private)
    api('bob','enroll',cid=cid)
    request('bob',file+private,expect=400)
    assert request('teacher',file+private)==b'class Square {}'
    assert not api('bob','detail',cid=cid,manager=True)['results']
    api('alice','issue',400,cid=cid)
    api('alice','grade',400,cid=cid,result=sub['id'],score=90)
    api('teacher','grade',400,cid=cid,result=sub['id'],score=101)
    api('teacher','grade',cid=cid,result=sub['id'],score=59)
    assert api('alice','home')['enrollments'][0]['percent']=='75'
    api('alice','issue',400,cid=cid)
    api('alice','submit',cid=cid,item=task['id'],answer='return x*x;')
    api('teacher','grade',cid=cid,result=sub['id'],score=90,feedback='Good')
    assert api('alice','home')['enrollments'][0]['percent']=='100'
    api('alice','review',cid=cid,stars=5,comment='Excellent')
    api('alice','review',cid=cid,stars=4,comment='Great')
    assert len(api('teacher','home')['reviews'])==1
    code=api('alice','issue',cid=cid)['id']
    assert api('alice','issue',cid=cid)['id']==code
    assert api('','verify',code=code)['title']==meta['title']
    api('','verify',400,code='unknown')
    uid=api('alice','home')['me']['id']
    api('teacher','toggle',400,target=uid)
    api('admin','toggle',target=uid)
    api('alice','home',400)
    api('admin','toggle',target=uid)
    api('alice','logout')
    api('alice','home',400)
    api('admin','save',cid=cid,**(meta|{'state':'Archived'}))
    api('bob','detail',400,cid=cid)
    api('admin','save',cid=cid,**meta)
    return code,file+pdf

if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as tmp:
        proc=start(tmp)
        try:code,link=run()
        finally:stop(proc)
        proc=start(tmp)
        try:
            api('admin','home',400)
            api('alice','login',email='alice@demo.test',password='Example#42')
            home=api('alice','home')
            assert home['awards'][0]['id']==code and home['enrollments'][0]['percent']=='100'
            assert request('alice',link)==(jar.parent/'samples'/'Java-Method-Notes.txt').read_bytes()
            print('PASS:',checks,'HTTP responses including restart and authorization checks')
        finally:stop(proc)
