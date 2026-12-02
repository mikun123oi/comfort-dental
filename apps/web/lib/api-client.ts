import {supabaseBrowser} from "@/lib/supabase-browser";
const base=(process.env.NEXT_PUBLIC_API_BASE_URL||"http://localhost:4000").replace(/\/$/,"");
export async function apiFetch(path:string,init:RequestInit={}){const headers=new Headers(init.headers);if(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY){try{const {data}=await supabaseBrowser().auth.getSession();if(data.session?.access_token)headers.set("Authorization",`Bearer ${data.session.access_token}`)}catch{}}return fetch(`${base}${path.startsWith("/")?path:`/${path}`}`,{...init,headers})}
