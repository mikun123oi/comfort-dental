"use client";
import {useEffect,useState} from "react";
import {supabaseBrowser} from "@/lib/supabase-browser";
import {apiFetch} from "@/lib/api-client";

export function useLiveContent<T=any>(collection:string){
 const [data,setData]=useState<T[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 async function load(){
  try{
   const r=await apiFetch(`/content/${collection}`,{cache:"no-store"});
   const j=await r.json();
   if(!r.ok)throw new Error(j.error||"Content load failed");
   setData(j.data||[]);
   setError("");
  }catch(e:any){
   setError(e.message||"Unable to load");
  }finally{
   setLoading(false);
  }
 }
 useEffect(()=>{
  load();
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)return;
  try{
   const supabase=supabaseBrowser();
   const channelId=`live-${collection}-${Math.random().toString(36).slice(2)}`;
   const ch=supabase
    .channel(channelId)
    .on("postgres_changes",{event:"*",schema:"public",table:"cms_change_events",filter:`table_name=eq.${collection}`},()=>load())
    .subscribe();
   return()=>{supabase.removeChannel(ch)};
  }catch{}
 },[collection]);
 return {data,loading,error,refresh:load};
}