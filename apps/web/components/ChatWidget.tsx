"use client";
import {useEffect,useRef,useState} from "react";
import {MessageCircle,X} from "lucide-react";
import {apiFetch} from "@/lib/api-client";

function renderFormattedText(text:string){
 return text.split("\n").map((line,li)=>{
  const trimmed=line.replace(/^\*\s+/,"• ");
  const parts=trimmed.split(/(\*\*[^*]+\*\*)/g).map((part,pi)=>
   part.startsWith("**")&&part.endsWith("**")?<strong key={pi}>{part.slice(2,-2)}</strong>:part
  );
  return <span key={li}>{parts}{li<text.split("\n").length-1&&"\n"}</span>;
 });
}

export function ChatWidget(){const [open,setOpen]=useState(false),[message,setMessage]=useState(""),[conversation,setConversation]=useState(""),[messages,setMessages]=useState<any[]>([{role:"bot",text:"Hello! Ask us about services, fees or cash availability. Please never share your PIN or OTP."}]),[busy,setBusy]=useState(false);const listRef=useRef<HTMLDivElement>(null),inputRef=useRef<HTMLInputElement>(null);useEffect(()=>{if(open&&listRef.current){listRef.current.scrollTop=listRef.current.scrollHeight}},[messages,busy,open]);useEffect(()=>{if(open)inputRef.current?.focus()},[open]);async function send(e:any){e.preventDefault();const text=message.trim();if(!text||busy)return;setMessages(m=>[...m,{role:"visitor",text}]);setMessage("");setBusy(true);try{const r=await apiFetch("/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text,conversation_id:conversation||undefined,history:messages})});const j=await r.json();if(!r.ok)throw new Error(j.error);setConversation(j.conversation_id);setMessages(m=>[...m,{role:"bot",text:j.reply}])}catch{setMessages(m=>[...m,{role:"bot",text:"Sorry, chat is temporarily unavailable. Please use the contact form or WhatsApp."}])}finally{setBusy(false)}}return <><button className="chat-launch" onClick={()=>setOpen(!open)} aria-label={open?"Close chat":"Open chat assistant"} title={open?"Close chat":"Chat with us"}>{open?<X size={24}/>:<MessageCircle size={26}/>}</button>{open&&<aside className="chat-panel"><div className="chat-top"><strong>Toyin CashPoint assistant</strong><small>AI support • please keep banking details private</small></div><div className="chat-messages" ref={listRef}>{messages.map((m,i)=><div key={i} className={`chat-bubble ${m.role}`}>{renderFormattedText(m.text)}</div>)}{busy&&<div className="chat-bubble bot typing-indicator">Typing…</div>}</div><form onSubmit={send} className="chat-form"><input ref={inputRef} value={message} onChange={e=>setMessage(e.target.value)} maxLength={1500} placeholder="Ask about our services…"/><button className="btn" disabled={busy||!message.trim()}>Send</button></form></aside>}</>}