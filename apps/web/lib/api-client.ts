import {supabaseBrowser} from "@/lib/supabase-browser";
const base=(process.env.NEXT_PUBLIC_API_BASE_URL||"http://localhost:4000").replace(/\/$/,"");
export async function apiFetch(path:string,init:RequestInit={}){const {data}=await supabaseBrowser().auth.getSession();const headers=new Headers(init.headers);if(data.session?.access_token)headers.set("Authorization",`Bearer ${data.session.access_token}`);return fetch(`${base}${path.startsWith("/")?path:`/${path}`}`,{...init,headers})}
