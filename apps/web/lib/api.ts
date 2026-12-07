import {apiFetch} from "@/lib/api-client";
export async function getCollection<T=any>(name:string){const r=await apiFetch(`/content/${name}?admin=1`,{cache:"no-store"});if(!r.ok)throw new Error("Unable to load site content");return (await r.json()) as T}
export async function saveRecord(collection:string,record:any){const r=await apiFetch(`/content/${collection}`,{method:record.id?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(record)});const j=await r.json();if(!r.ok)throw new Error(j.error||"Save failed");return j}
export async function deleteRecord(collection:string,id:string){const r=await apiFetch(`/content/${collection}/${encodeURIComponent(id)}`,{method:"DELETE"});const j=await r.json();if(!r.ok)throw new Error(j.error||"Delete failed");return j}
