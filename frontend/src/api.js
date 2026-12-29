export const API_URL=import.meta.env.VITE_API_URL||((location.hostname==='localhost'||location.hostname==='127.0.0.1')?'http://localhost:5000/api':'/api');
export const token=()=>sessionStorage.getItem('pixora_token');
export const currentUser=()=>JSON.parse(sessionStorage.getItem('pixora_user')||'null');
export const setAuth=d=>{sessionStorage.setItem('pixora_token',d.token);sessionStorage.setItem('pixora_user',JSON.stringify(d.user))};
export const clearAuth=()=>{sessionStorage.removeItem('pixora_token');sessionStorage.removeItem('pixora_user')};
export async function api(path,options={}){const headers={...(options.headers||{})};if(token())headers.Authorization='Bearer '+token();if(!(options.body instanceof FormData))headers['Content-Type']='application/json';const response=await fetch(API_URL+path,{...options,headers});let data;try{data=await response.json()}catch{data={}};if(!response.ok)throw new Error(data.message||'Request failed');return data}
export const avatar=u=>u?.profilePicture||`https://ui-avatars.com/api/?name=${encodeURIComponent(u?.username||'PIXORA')}&background=7857ff&color=fff`;
