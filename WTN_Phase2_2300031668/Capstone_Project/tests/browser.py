"""Optional UI regression. Requires Python 3.10+, Playwright and Chromium."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess,os,tempfile,time,urllib.request
jar=Path(__file__).resolve().parents[1]/'OrbitLMS.jar'
url='http://127.0.0.1:8550'
errors=[]
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    proc=subprocess.Popen(['java','-jar',str(jar),'8550'],cwd=tmp,env=dict(os.environ,ORBIT_NO_BROWSER='1'))
    try:
        for _ in range(100):
            try:
                urllib.request.urlopen(url,timeout=1)
                break
            except OSError: time.sleep(.2)
        browser=pw.chromium.launch(headless=True)
        p=browser.new_page(viewport={'width':1380,'height':900})
        p.set_default_timeout(6000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        def click(name): p.get_by_role('button',name=name,exact=True).first.click()
        def fill(name,val): p.locator('[name="'+name+'"]').first.fill(val)
        def see(text):p.get_by_text(text,exact=True).first.wait_for()
        def screen(name):
            if os.getenv("ORBIT_SHOTS"):p.screenshot(path=os.environ["ORBIT_SHOTS"]+'/'+name+'.png',full_page=True)
        p.goto(url)
        see('Welcome back');screen('login')
        click('Instructor');see('Welcome, Arjun')
        click('New course');fill('title','Java Lab');fill('category','Programming');fill('description','A practical session.')
        p.select_option('[name=state]','Published');click('Save course')
        see('Java Lab');click('Add lesson');fill('title','Lesson A');fill('body','Practice methods.')
        p.locator('[type=file]').set_input_files(dict(name='intro.txt',mimeType='text/plain',buffer=b'Example'))
        p.locator('dialog form button').last.click()
        see('1. Lesson A')
        click('Assessments');click('Assignment');fill('title','Square');fill('body','Write a method.');click('Add assignment')
        see('Square');click('Quiz');fill('title','Two questions');click('Add question')
        for i in '01':
            for k,v in zip('qabc',['Choose one','1','2','3']):fill(k+i,v)
        click('Publish quiz');see('Two questions')
        click('Sign out');click('Student');see('Welcome, Ananya');screen('dashboard')
        p.set_viewport_size({'width':390,'height':844});screen('mobile')
        assert p.evaluate('document.body.scrollWidth <= innerWidth')
        click('Browse courses')
        p.get_by_role('searchbox').fill('Java Lab');click('Enroll now')
        see('Practice methods.');click('Mark complete');see('1 of 3 complete')
        click('Assessments');fill('answer','return x*x;');click('Submit assignment');see('Awaiting review')
        for i in '01':p.check('[name=choice'+i+'][value="0"]')
        click('Submit quiz');see('100% · Passed');see('2 of 3 complete')
        assert not p.get_by_text('Get certificate').count()
        click('Reviews');fill('comment','Clear examples');click('Post review');see('Clear examples')
        click('Sign out');click('Instructor');click('Courses')
        p.locator('article').filter(has_text='Java Lab').get_by_role('button').click()
        click('Assessments');fill('score','93');fill('feedback','Well done');click('Send grade');see('93% · Passed')
        click('Sign out');click('Student');click('My courses')
        p.locator('article').filter(has_text='Java Lab').get_by_role('button').click()
        click('Get certificate');see('Certificate of completion')
        code=p.locator('.certificate small').inner_text().split()[-1]
        p.set_viewport_size({'width':1300,'height':850});screen('certificate')
        assert len(p.pdf(landscape=True))>1000
        click('Sign out');click('Verify a certificate');fill('code',code);click('Verify');see('Verified');click('Close')
        click('Admin');click('Users');see('student@orbit.test')
        assert not errors,errors
        print('PASS: instructor, student and admin browser workflows')
    finally:
        if 'p' in locals():
            if errors:print(errors)
            print(p.locator('body').inner_text()[:650])
            screen('last')
        proc.terminate();proc.wait(timeout=12)
