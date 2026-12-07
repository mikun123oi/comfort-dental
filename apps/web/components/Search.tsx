"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {apiFetch} from "@/lib/api-client";

export function Search(){
 const [q,setQ]=useState(""),[results,setResults]=useState<any[]>([]),[open,setOpen]=useState(false);
 const wrapRef=useRef<HTMLDivElement>(null);
 const abortRef=useRef<AbortController|null>(null);

 useEffect(()=>{
  function onDocClick(e:MouseEvent){
   if(wrapRef.current&&!wrapRef.current.contains(e.target as Node))setOpen(false);
  }
  function onKey(e:KeyboardEvent){
   if(e.key==="Escape")setOpen(false);
  }
  document.addEventListener("mousedown",onDocClick);
  document.addEventListener("keydown",onKey);
  return()=>{document.removeEventListener("mousedown",onDocClick);document.removeEventListener("keydown",onKey)};
 },[]);

 useEffect(()=>{
  const term=q.trim();
  if(term.length<2){
   abortRef.current?.abort();
   setResults([]);
   return;
  }
  const timer=setTimeout(async()=>{
   abortRef.current?.abort();
   const ctrl=new AbortController();
   abortRef.current=ctrl;
   try{
    const r=await apiFetch(`/search?q=${encodeURIComponent(term)}`,{signal:ctrl.signal});
    const j=await r.json();
    if(!ctrl.signal.aborted){
     setResults(j.results||[]);
     setOpen(true);
    }
   }catch{}
  },220);
  return()=>clearTimeout(timer);
 },[q]);

 return <div className="site-search" ref={wrapRef}><input value={q} onChange={e=>setQ(e.target.value)} onFocus={()=>{if(q.trim().length>=2)setOpen(true)}} placeholder="Search services, FAQs…" aria-label="Search website"/>{open&&q.trim().length>1&&<div className="search-results">{results.length?results.map((x:any,i)=><Link key={i} href={x.href} onClick={()=>setOpen(false)}><strong>{x.title}</strong><small>{x.type}</small></Link>):<p>No matching content found.</p>}<button type="button" onClick={()=>setOpen(false)}>Close</button></div>}</div>;
}
