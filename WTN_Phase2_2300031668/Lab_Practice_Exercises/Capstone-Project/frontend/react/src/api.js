export const base=import.meta.env.VITE_API_URL || 'http://localhost:8088/api';
export const standalone=import.meta.env.VITE_MONOLITH==='true';
export async function request(path,{token,method='GET',body}={}){
 const res=await fetch(base+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body?{body:JSON.stringify(body)}:{})});
 if(!res.ok){let error;try{error=await res.json()}catch{}throw new Error(error?.message||res.status+' '+res.statusText)}
 if(res.status===204)return null;return res.json();
}
