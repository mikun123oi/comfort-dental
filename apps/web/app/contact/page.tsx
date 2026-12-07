"use client";
import {PageHead} from "@/components/ContentPage";
import {useLiveContent} from "@/lib/use-live-content";

export default function Contact(){
 const {data:settings}=useLiveContent<any>("site_settings");
 const v=Object.fromEntries(settings.map((x:any)=>[x.key,x.value]));
 const address=v.address||"7, Erinle Street, Lagos State, Nigeria";
 const whatsapp=v.whatsapp_number||"";
 return <>
  <PageHead title="Talk to our team." description="Use the live chat bubble at the bottom right to ask about services, cash availability, mint notes, fees or directions."/>
  <section className="container section">
   <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:28}}>
    <div className="card">
     <span className="eyebrow">Live assistant</span>
     <h2>Chat with us anytime.</h2>
     <p className="muted" style={{lineHeight:1.8}}>Click the chat bubble at the bottom-right corner of your screen for instant answers on our services, current cash &amp; mint availability, fees, and FAQs.</p>
     <div style={{marginTop:18,lineHeight:1.9}}>
      <div><strong>Address:</strong> <span className="muted">{address}</span></div>
      <div><strong>Opening hours:</strong> <span className="muted">{v.opening_hours||"6:30 AM – 9:00 PM"}</span></div>
      {v.phone&&<div><strong>Phone:</strong> <span className="muted">{v.phone}</span></div>}
      {v.email&&<div><strong>Email:</strong> <span className="muted">{v.email}</span></div>}
     </div>
     {whatsapp&&<div style={{marginTop:18}}><a className="btn" href={`https://wa.me/${whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer">Message on WhatsApp →</a></div>}
    </div>
    <div className="card">
     <span className="eyebrow">Visit us</span>
     <h2>Local service, personal support.</h2>
     <p className="muted">Use the map below this page for directions. Please confirm current opening hours and cash availability before travelling.</p>
     <h3>Helpful to know</h3>
     <ul className="muted" style={{lineHeight:2,paddingLeft:20}}>
      <li>Keep transaction details private.</li>
      <li>Check the amount and fee before confirming.</li>
      <li>Retain your receipt or transaction reference.</li>
      <li>Never share your PIN or OTP with anyone.</li>
     </ul>
    </div>
   </div>
  </section>
 </>;
}
