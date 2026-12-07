"use client";
import {useCallback,useEffect,useState} from "react";
import {supabaseBrowser} from "@/lib/supabase-browser";
import {apiFetch} from "@/lib/api-client";

type Entry={data:any[];loaded:boolean;error:string;promise:Promise<void>|null;listeners:Set<()=>void>;subscribed:boolean};
const store=new Map<string,Entry>();

function getEntry(collection:string):Entry{
 let e=store.get(collection);
 if(!e){
  e={data:[],loaded:false,error:"",promise:null,listeners:new Set(),subscribed:false};
  store.set(collection,e);
 }
 return e;
}

function notify(collection:string){
 const e=getEntry(collection);
 for(const fn of e.listeners)fn();
}

async function fetchCollection(collection:string,force=false){
 const e=getEntry(collection);
 if(e.promise&&!force)return e.promise;
 const run=(async()=>{
  try{
   const r=await apiFetch(`/content/${collection}`,{cache:"no-store"});
   const j=await r.json();
   if(!r.ok)throw new Error(j.error||"Content load failed");
   e.data=j.data||[];
   e.error="";
   e.loaded=true;
  }catch(err:any){
   e.error=err?.message||"Unable to load";
   e.loaded=true;
  }finally{
   e.promise=null;
   notify(collection);
  }
 })();
 e.promise=run;
 return run;
}

function ensureRealtime(collection:string){
 const e=getEntry(collection);
 if(e.subscribed)return;
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)return;
 try{
  e.subscribed=true;
  const supabase=supabaseBrowser();
  supabase
   .channel(`shared-live-${collection}`)
   .on("postgres_changes",{event:"*",schema:"public",table:"cms_change_events",filter:`table_name=eq.${collection}`},()=>fetchCollection(collection,true))
   .subscribe();
 }catch{
  e.subscribed=false;
 }
}

export function useLiveContent<T=any>(collection:string){
 const [,setTick]=useState(0);
 const entry=getEntry(collection);

 useEffect(()=>{
  const e=getEntry(collection);
  const bump=()=>setTick(t=>t+1);
  e.listeners.add(bump);
  ensureRealtime(collection);
  if(!e.loaded&&!e.promise){
   fetchCollection(collection);
  }
  return()=>{
   e.listeners.delete(bump);
  };
 },[collection]);

 const refresh=useCallback(()=>fetchCollection(collection,true),[collection]);
 return {data:entry.data as T[],loading:!entry.loaded,error:entry.error,refresh};
}
