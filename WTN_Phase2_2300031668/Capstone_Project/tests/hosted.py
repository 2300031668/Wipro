"""Exercise the same functional suite through the compact hosting profile."""
import base64
import os
import secrets
import tempfile
import integration as suite

key=secrets.token_hex(24)
auth='Basic '+base64.b64encode(('evaluator:'+key).encode()).decode()
suite.port=8730
os.environ.update(ORBIT_HOSTED='1',PORT=str(suite.port),ORBIT_ACCESS_KEY=key)
original=suite.request

def authorized(who,path,body=None,expect=200,headers=None):
    return original(who,path,body,expect,{'Authorization':auth,**(headers or {})})

suite.request=authorized
with tempfile.TemporaryDirectory() as tmp:
    process=suite.start(tmp)
    try:
        assert original('','/healthz')==b'ready'
        original('','/',expect=401)
        original('','/api/home',b'',expect=401)
        original('','/app.js',expect=401,headers={'Authorization':'Basic Zm9vOmJhcg=='})
        suite.run()
        print('PASS: compact Java gateway, evaluator access and course workflow')
    finally:
        suite.stop(process)
