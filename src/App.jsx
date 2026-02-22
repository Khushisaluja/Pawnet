import { useState, useEffect, useMemo } from "react";

/* ═══════════════════════════════════════════════════════════════
   PAWNET v3 — Warm Civic-Modern Rescue Platform
   Palette: Chocolate brown, toffee, cream, terracotta accents
   Font: IBM Plex Sans (legible) + Playfair Display (warmth)
   Tone: Trusted, warm, capable — like a well-designed NGO app
   ═══════════════════════════════════════════════════════════════ */

const T = {
  brown:    "#5C3D2E",
  brownMid: "#7B5B4C",
  brownLt:  "#A68776",
  toffee:   "#C4956A",
  cream:    "#FBF7F2",
  warmWhite:"#FFFCF8",
  sand:     "#F3EDE4",
  terracotta:"#C75B39",
  terraBg:  "#FDF0EB",
  terraBord:"#F5C4B0",
  amber:    "#D4900A",
  amberBg:  "#FDF6E3",
  green:    "#3D7A5F",
  greenBg:  "#EDF7F0",
  greenBord:"#B8DFC8",
  blue:     "#4A6FA5",
  blueBg:   "#EDF2FA",
  purple:   "#7B5EA7",
  text:     "#2D1F16",
  textMid:  "#6B5B52",
  textLt:   "#9B8E86",
  border:   "#E8DFD6",
  borderLt: "#F0EAE2",
  cardBg:   "#FFFFFF",
  shadow:   "0 1px 8px rgba(92,61,46,.06)",
  shadowMd: "0 4px 20px rgba(92,61,46,.1)",
};

const SEV = {
  CRITICAL: { label:"Critical",color:T.terracotta,bg:T.terraBg,brd:T.terraBord,ic:"●" },
  MODERATE: { label:"Moderate",color:T.amber,bg:T.amberBg,brd:"#F5E1A8",ic:"●" },
  STABLE:   { label:"Stable",color:T.brownLt,bg:T.sand,brd:T.border,ic:"●" },
  RESOLVED: { label:"Resolved",color:T.green,bg:T.greenBg,brd:T.greenBord,ic:"✓" },
};

const CS = {
  REPORTED:  { label:"Reported", color:T.terracotta,step:0 },
  ASSIGNED:  { label:"Assigned", color:T.amber,step:1 },
  ON_ROUTE:  { label:"On Route", color:T.blue,step:2 },
  TRANSPORT: { label:"Transport",color:T.purple,step:3 },
  RESCUED:   { label:"Rescued",  color:T.green,step:4 },
};

const CASES = [
  {id:"RC-0417",severity:"CRITICAL",animal:"Dog — hit by vehicle",desc:"Adult stray dog struck on road, bleeding from hind leg, unable to stand. Conscious but in shock. Needs immediate veterinary transport.",location:"Sector 17-C, Rose Garden gate",dist:0.4,time:4,reporter:{name:"Priya S.",verified:true,phone:"98XXX-XX412"},status:"REPORTED",assignee:null,lockTimer:null,timeline:[{event:"Reported",time:"4 min ago",by:"Priya S."}],updates:[],photo:"https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop"},
  {id:"RC-0416",severity:"CRITICAL",animal:"Cat — trapped in drain",desc:"Kitten wedged inside storm drain grate. Audible distress calls. Water level rising due to recent rain. Urgent extraction needed.",location:"Sector 22-B, Market backstreet",dist:1.1,time:12,reporter:{name:"Amit K.",verified:false,phone:"97XXX-XX831"},status:"ASSIGNED",assignee:{name:"Ravi M.",verified:true,org:"Paws Chandigarh"},lockTimer:11,timeline:[{event:"Reported",time:"12 min ago",by:"Amit K."},{event:"Assigned",time:"8 min ago",by:"Ravi M."},{event:"Update: ETA 5 min, carrying tools",time:"3 min ago",by:"Ravi M."}],updates:[{by:"Ravi M.",text:"ETA 5 min. Carrying extraction tools and towels.",time:"3 min ago"}],photo:"https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400&h=300&fit=crop"},
  {id:"RC-0415",severity:"MODERATE",animal:"Dog — limping, possible fracture",desc:"Medium stray dog limping badly on front left leg. Can walk slowly. Allows approach. Near bus shelter.",location:"Sector 35-D, Bus Stand",dist:2.3,time:28,reporter:{name:"Neha G.",verified:true,phone:"99XXX-XX156"},status:"REPORTED",assignee:null,lockTimer:null,timeline:[{event:"Reported",time:"28 min ago",by:"Neha G."}],updates:[],photo:"https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&h=300&fit=crop"},
  {id:"RC-0414",severity:"STABLE",animal:"Cow — minor wound on back",desc:"Cow resting near highway divider with small laceration. Not in acute distress but wound needs cleaning to prevent infection.",location:"IT Park Road, near divider",dist:3.8,time:47,reporter:{name:"Suresh P.",verified:true,phone:"98XXX-XX901"},status:"ON_ROUTE",assignee:{name:"Rescue Team Alpha",verified:true,org:"Animal Aid CHD"},lockTimer:null,timeline:[{event:"Reported",time:"47 min ago",by:"Suresh P."},{event:"Assigned",time:"38 min ago",by:"Rescue Team Alpha"},{event:"On Route",time:"30 min ago",by:"Rescue Team Alpha"}],updates:[{by:"Rescue Team Alpha",text:"Approaching location. Antiseptic kit ready.",time:"10 min ago"}],photo:"https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=400&h=300&fit=crop"},
  {id:"RC-0410",severity:"RESOLVED",animal:"Puppy — dehydration",desc:"Dehydrated puppy found under parked car. Now receiving IV fluids at vet clinic.",location:"Sector 8, near Gurudwara",dist:1.5,time:180,reporter:{name:"Kunal A.",verified:true,phone:"91XXX-XX302"},status:"RESCUED",assignee:{name:"Dr. Meera Clinic",verified:true,org:"PetCare CHD"},lockTimer:null,timeline:[{event:"Reported",time:"3 hrs ago",by:"Kunal A."},{event:"Assigned",time:"2h50m ago",by:"Simran V."},{event:"On Route",time:"2h40m ago",by:"Simran V."},{event:"Transport Arranged",time:"2h20m ago",by:"Simran V."},{event:"Rescued — at Dr. Meera Clinic",time:"1h30m ago",by:"Dr. Meera Clinic"}],updates:[],photo:"https://images.unsplash.com/photo-1583337130417-13104dec14a3?w=400&h=300&fit=crop"},
];

const LOST=[
  {id:"LP-91",animal:"Golden Retriever",name:"Bruno",posted:"2 days ago",desc:"Male, 3 years, blue collar with brass tag. Friendly. Last seen jogging path east end.",location:"Sukhna Lake, Sector 1",owner:"Meera J.",verified:true,photo:"https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=300&fit=crop",matches:[
    {id:"FM-201",confidence:87,reason:"Breed match (Golden Retriever), color match (golden), size match (large), blue collar detected in image. Found 2.3km from last seen location within 24hr window.",animal:"Golden Retriever",foundLoc:"Sector 5, Rock Garden",foundTime:"1 day ago",finder:"Rahul D.",verified:true,photo:"https://images.unsplash.com/photo-1612774412771-005ed8e861d2?w=400&h=300&fit=crop"},
    {id:"FM-202",confidence:41,reason:"Partial breed match (Labrador mix), similar size/color. 4.1km away, 3-day gap reduces confidence.",animal:"Labrador mix",foundLoc:"Sector 10",foundTime:"3 days ago",finder:"Sunita P.",verified:false,photo:"https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop"},
  ]},
  {id:"LP-92",animal:"Persian Cat",name:"Snowball",posted:"5 hours ago",desc:"White Persian, 2 years, green eyes. Indoor cat, very timid. Escaped through window.",location:"Sector 9, House 142",owner:"Ananya R.",verified:true,photo:"https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",matches:[
    {id:"FM-203",confidence:29,reason:"Color match (white), long-haired. Different breed likely. 1.8km away, 2-day gap.",animal:"White cat",foundLoc:"Sector 8, Park",foundTime:"2 days ago",finder:"Vikram S.",verified:false,photo:"https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=300&fit=crop"},
  ]},
];

const FOUND=[
  {id:"FP-201",animal:"Golden Retriever",posted:"1 day ago",desc:"Friendly golden retriever near Rock Garden. Blue collar, tag scratched.",location:"Sector 5, Rock Garden",finder:"Rahul D.",verified:true,photo:"https://images.unsplash.com/photo-1612774412771-005ed8e861d2?w=400&h=300&fit=crop"},
  {id:"FP-203",animal:"White Cat",posted:"2 days ago",desc:"White long-haired cat under car. Well-groomed, likely domestic.",location:"Sector 8, Park",finder:"Vikram S.",verified:false,photo:"https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=300&fit=crop"},
  {id:"FP-204",animal:"Indie Puppy",posted:"6 hours ago",desc:"Small brown indie puppy tied to pole. Collar, no ID. Friendly.",location:"Sector 15, Near PGI",finder:"Kunal A.",verified:true,photo:"https://images.unsplash.com/photo-1583337130417-13104dec14a3?w=400&h=300&fit=crop"},
];

const ADOPT=[
  {id:"AD-01",animal:"Indie Dog — Female",name:"Luna",age:"~1 yr",desc:"Spayed, vaccinated, house-trained. Very affectionate.",shelter:"Paws Chandigarh",verified:true,photo:"https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop"},
  {id:"AD-02",animal:"Tabby Cat — Male",name:"Milo",age:"~2 yrs",desc:"Neutered, vaccinated. Calm indoor cat.",shelter:"Animal Aid CHD",verified:true,photo:"https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=300&fit=crop"},
];

const IC={
  paw:<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M8.35 3C9.53 2.83 10.78 4.12 11.14 5.9C11.5 7.67 10.85 9.25 9.67 9.43C8.5 9.6 7.24 8.31 6.88 6.54C6.5 4.76 7.18 3.18 8.35 3M15.5 3C16.69 3.18 17.35 4.76 17 6.54C16.64 8.31 15.38 9.6 14.21 9.43C13.03 9.25 12.38 7.67 12.74 5.9C13.1 4.12 14.34 2.83 15.5 3M3 7.6C4.14 7.11 5.69 8 6.5 9.55C7.26 11.13 7 12.79 5.87 13.28C4.74 13.77 3.2 12.89 2.41 11.31C1.63 9.73 1.86 8.08 3 7.6M21 7.6C22.14 8.08 22.37 9.73 21.59 11.31C20.8 12.89 19.26 13.77 18.13 13.28C17 12.79 16.74 11.13 17.5 9.55C18.31 8 19.86 7.11 21 7.6M12 22C7.5 22 5.27 17.79 7.14 15.31C8.21 13.89 9.42 12.5 12 12.5C14.58 12.5 15.79 13.89 16.86 15.31C18.73 17.79 16.5 22 12 22"/></svg>,
  alert:<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/></svg>,
  pin:<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd"/></svg>,
  map:<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fillRule="evenodd" d="M8.157 2.176a1.5 1.5 0 00-1.147 0l-4.084 1.69A1.5 1.5 0 002 5.251v10.877a1.5 1.5 0 002.074 1.386l3.51-1.453 4.26 1.763a1.5 1.5 0 001.146 0l4.083-1.69A1.5 1.5 0 0018 14.748V3.873a1.5 1.5 0 00-2.073-1.386l-3.51 1.452-4.26-1.763zM7.58 5a.75.75 0 01.75.75v6.5a.75.75 0 01-1.5 0v-6.5A.75.75 0 017.58 5zm5.59 2.75a.75.75 0 00-1.5 0v6.5a.75.75 0 001.5 0v-6.5z" clipRule="evenodd"/></svg>,
  phone:<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" clipRule="evenodd"/></svg>,
  lock:<svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13"><path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd"/></svg>,
  check:<svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd"/></svg>,
  back:<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd"/></svg>,
  close:<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"/></svg>,
  send:<svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.925A1.5 1.5 0 005.135 9.25H10.5a.75.75 0 010 1.5H5.135a1.5 1.5 0 00-1.442 1.086l-1.414 4.926a.75.75 0 00.826.95 28.896 28.896 0 0015.293-7.154.75.75 0 000-1.115A28.897 28.897 0 003.105 2.289z"/></svg>,
  clock:<svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd"/></svg>,
  shield:<svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13"><path fillRule="evenodd" d="M9.661 2.237a.531.531 0 01.678 0 11.947 11.947 0 007.078 2.749.5.5 0 01.479.425c.069.52.104 1.05.104 1.59 0 5.162-3.26 9.563-7.834 11.256a.48.48 0 01-.332 0C5.26 16.564 2 12.163 2 7c0-.538.035-1.069.104-1.589a.5.5 0 01.48-.425 11.947 11.947 0 007.077-2.75z" clipRule="evenodd"/></svg>,
  user:<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z"/></svg>,
  list:<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10zm0 5.25a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75a.75.75 0 01-.75-.75z" clipRule="evenodd"/></svg>,
  ai:<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path d="M15.98 1.804a1 1 0 00-1.96 0l-.24 1.192a1 1 0 01-.784.785l-1.192.24a1 1 0 000 1.958l1.192.24a1 1 0 01.785.785l.24 1.192a1 1 0 001.958 0l.24-1.192a1 1 0 01.785-.785l1.192-.24a1 1 0 000-1.958l-1.192-.24a1 1 0 01-.785-.785l-.24-1.192zM7.985 5.36a1.5 1.5 0 00-2.97 0l-.634 3.14a1.5 1.5 0 01-1.208 1.21l-3.14.633a1.5 1.5 0 000 2.964l3.14.634a1.5 1.5 0 011.208 1.209l.634 3.14a1.5 1.5 0 002.97 0l.634-3.14a1.5 1.5 0 011.21-1.209l3.14-.634a1.5 1.5 0 000-2.964l-3.14-.634a1.5 1.5 0 01-1.21-1.209L7.985 5.36z"/></svg>,
  community:<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path d="M7 8a3 3 0 100-6 3 3 0 000 6zM14.5 9a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM1.615 16.428a1.224 1.224 0 01-.569-1.175 6.002 6.002 0 0111.908 0c.058.467-.172.92-.57 1.174A9.953 9.953 0 017 18a9.953 9.953 0 01-5.385-1.572zM14.5 16h-.106c.07-.297.088-.611.048-.933a7.47 7.47 0 00-1.588-3.755 4.502 4.502 0 015.874 2.636.818.818 0 01-.36.98A7.465 7.465 0 0114.5 16z"/></svg>,
  msg:<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path fillRule="evenodd" d="M3.43 2.524A41.29 41.29 0 0110 2c2.236 0 4.43.18 6.57.524 1.437.231 2.43 1.49 2.43 2.902v5.148c0 1.413-.993 2.67-2.43 2.902a41.202 41.202 0 01-3.55.414c-.28.02-.521.18-.643.413l-1.712 3.293a.75.75 0 01-1.33 0l-1.713-3.293a.75.75 0 00-.642-.413 41.218 41.218 0 01-3.55-.414C1.993 13.245 1 11.986 1 10.574V5.426c0-1.413.993-2.67 2.43-2.902z" clipRule="evenodd"/></svg>,
  chev:<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>,
  right:<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd"/></svg>,
  cam:<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fillRule="evenodd" d="M1 8a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 018.07 3h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0016.07 6H17a2 2 0 012 2v7a2 2 0 01-2 2H3a2 2 0 01-2-2V8zm13.5 3a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM10 14a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/></svg>,
};

const Sh=({children})=>(
  <div style={{width:"100%",maxWidth:430,margin:"0 auto",height:"100vh",minHeight:700,background:T.cream,fontFamily:"'IBM Plex Sans',-apple-system,sans-serif",color:T.text,position:"relative",overflow:"hidden"}}>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
      @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
      @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
      @keyframes loadBar{from{width:0}to{width:100%}}
      @keyframes glow{0%,100%{box-shadow:0 0 0 0 rgba(199,91,57,.3)}50%{box-shadow:0 0 0 8px rgba(199,91,57,0)}}
      *{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
      img{display:block}
      input:focus,textarea:focus{outline:none;border-color:${T.brown}!important}
      ::-webkit-scrollbar{display:none}
    `}</style>
    {children}
  </div>
);

const Lbl=({children})=><div style={{fontSize:11,fontWeight:600,color:T.textMid,textTransform:"uppercase",letterSpacing:".6px",marginBottom:8}}>{children}</div>;
const Hdg=({children,style:s})=><div style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:20,fontWeight:600,color:T.brown,letterSpacing:"-.3px",...s}}>{children}</div>;

export default function PawNet(){
  const [scr,setScr]=useState("splash");
  const [tab,setTab]=useState("rescue");
  const [cases,setCases]=useState(CASES);
  const [sevF,setSevF]=useState("ALL");
  const [viewM,setViewM]=useState("list");
  const [detId,setDetId]=useState(null);
  const [lostId,setLostId]=useState(null);
  const [comTab,setComTab]=useState("lost");
  const [showRep,setShowRep]=useState(false);
  const [expMatch,setExpMatch]=useState(null);
  const [rf,setRf]=useState({name:"",phone:"",otp:"",desc:"",sev:"CRITICAL",photos:0});
  const [otpSt,setOtpSt]=useState("idle");
  const [repOk,setRepOk]=useState(false);
  const [upTxt,setUpTxt]=useState("");
  const [mapR,setMapR]=useState("3");

  useEffect(()=>{if(scr==="splash"){const t=setTimeout(()=>setScr("app"),2000);return()=>clearTimeout(t)}},[scr]);

  const filtered=useMemo(()=>{
    let f=cases;if(sevF!=="ALL")f=f.filter(c=>c.severity===sevF);
    return f.sort((a,b)=>{const o={CRITICAL:0,MODERATE:1,STABLE:2,RESOLVED:3};return o[a.severity]!==o[b.severity]?o[a.severity]-o[b.severity]:a.dist-b.dist});
  },[cases,sevF]);

  const claim=id=>setCases(p=>p.map(c=>c.id===id?{...c,status:"ASSIGNED",assignee:{name:"You",verified:true,org:null},lockTimer:0,timeline:[...c.timeline,{event:"Assigned",time:"Just now",by:"You"}]}:c));
  const advance=id=>setCases(p=>p.map(c=>{if(c.id!==id)return c;const o=["REPORTED","ASSIGNED","ON_ROUTE","TRANSPORT","RESCUED"],i=o.indexOf(c.status);if(i>=o.length-1)return c;const n=o[i+1];return{...c,status:n,severity:n==="RESCUED"?"RESOLVED":c.severity,timeline:[...c.timeline,{event:CS[n].label,time:"Just now",by:"You"}]}}));
  const postUp=id=>{if(!upTxt.trim())return;setCases(p=>p.map(c=>c.id===id?{...c,updates:[...c.updates,{by:"You",text:upTxt,time:"Just now"}],timeline:[...c.timeline,{event:"Update: "+upTxt,time:"Just now",by:"You"}]}:c));setUpTxt("")};
  const submitRep=()=>{setRepOk(true);setTimeout(()=>{setRepOk(false);setShowRep(false);setRf({name:"",phone:"",otp:"",desc:"",sev:"CRITICAL",photos:0});setOtpSt("idle")},2000)};

  // SPLASH
  if(scr==="splash")return(
    <Sh><div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:`linear-gradient(160deg, ${T.brown} 0%, #7B5B4C 60%, ${T.toffee} 100%)`,position:"relative"}}>
      <div style={{position:"absolute",inset:0,opacity:.06,backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2l2 3.5-2 3z' fill='%23fff' fill-opacity='1'/%3E%3C/svg%3E\")"}}/>
      <div style={{animation:"fadeIn .8s ease",textAlign:"center"}}>
        <div style={{color:"rgba(255,255,255,.9)",marginBottom:12,filter:"drop-shadow(0 2px 8px rgba(0,0,0,.2))"}}>
          <svg viewBox="0 0 24 24" fill="currentColor" width="56" height="56"><path d="M8.35 3C9.53 2.83 10.78 4.12 11.14 5.9C11.5 7.67 10.85 9.25 9.67 9.43C8.5 9.6 7.24 8.31 6.88 6.54C6.5 4.76 7.18 3.18 8.35 3M15.5 3C16.69 3.18 17.35 4.76 17 6.54C16.64 8.31 15.38 9.6 14.21 9.43C13.03 9.25 12.38 7.67 12.74 5.9C13.1 4.12 14.34 2.83 15.5 3M3 7.6C4.14 7.11 5.69 8 6.5 9.55C7.26 11.13 7 12.79 5.87 13.28C4.74 13.77 3.2 12.89 2.41 11.31C1.63 9.73 1.86 8.08 3 7.6M21 7.6C22.14 8.08 22.37 9.73 21.59 11.31C20.8 12.89 19.26 13.77 18.13 13.28C17 12.79 16.74 11.13 17.5 9.55C18.31 8 19.86 7.11 21 7.6M12 22C7.5 22 5.27 17.79 7.14 15.31C8.21 13.89 9.42 12.5 12 12.5C14.58 12.5 15.79 13.89 16.86 15.31C18.73 17.79 16.5 22 12 22"/></svg>
        </div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:700,color:"#fff",letterSpacing:"-1px"}}>PawNet</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.55)",letterSpacing:"2.5px",textTransform:"uppercase",marginTop:4}}>Rescue Network</div>
      </div>
      <div style={{marginTop:32,width:80,height:3,borderRadius:2,background:"rgba(255,255,255,.15)",overflow:"hidden"}}>
        <div style={{height:"100%",background:T.toffee,borderRadius:2,animation:"loadBar 1.8s ease forwards"}}/></div>
    </div></Sh>
  );

  // CASE DETAIL
  if(detId){
    const c=cases.find(x=>x.id===detId);if(!c){setDetId(null);return null}
    const sev=SEV[c.severity],st=CS[c.status],isU=c.assignee?.name==="You";
    const steps=["REPORTED","ASSIGNED","ON_ROUTE","TRANSPORT","RESCUED"],cur=steps.indexOf(c.status);
    return(<Sh><div style={{height:"100%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center",padding:"12px 16px",background:T.warmWhite,borderBottom:`1px solid ${T.border}`}}>
        <button onClick={()=>setDetId(null)} style={ib}>{IC.back}</button>
        <div style={{flex:1,textAlign:"center"}}><span style={{fontSize:12,fontWeight:600,color:sev.color}}>{sev.ic} {sev.label}</span><span style={{fontSize:12,color:T.textLt,marginLeft:8}}>{c.id}</span></div>
        <div style={{width:28}}/>
      </div>
      {c.status==="ASSIGNED"&&c.assignee&&<div style={{background:T.brown,color:"#fff",padding:"7px 16px",fontSize:11,display:"flex",alignItems:"center",gap:5}}>
        {IC.lock}<span>Locked by <strong>{c.assignee.name}</strong>{c.assignee.org&&<span style={{opacity:.7}}> · {c.assignee.org}</span>}{c.lockTimer!=null&&<span style={{color:T.toffee}}> · {c.lockTimer}m</span>}</span>
        {c.assignee.verified&&<span style={{marginLeft:"auto",color:T.toffee,fontSize:10,display:"flex",alignItems:"center",gap:2}}>{IC.shield} Verified</span>}
      </div>}
      <div style={{flex:1,overflow:"auto"}}>
        <div style={{height:200,background:T.sand,position:"relative"}}>
          <img src={c.photo} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>{e.target.style.display="none"}}/>
          <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,rgba(45,31,22,.8))",padding:"30px 16px 12px"}}>
            <div style={{color:"#fff",fontSize:17,fontWeight:600}}>{c.animal}</div>
            <div style={{color:"rgba(255,255,255,.7)",fontSize:12,display:"flex",alignItems:"center",gap:4,marginTop:2}}>{IC.pin} {c.location} · {c.dist}km</div>
          </div>
        </div>
        {/* Status pipeline */}
        <div style={{padding:"14px 16px",background:T.cardBg,borderBottom:`1px solid ${T.border}`}}>
          <Lbl>Case Progress</Lbl>
          <div style={{display:"flex",gap:3}}>{steps.map((s,i)=>{const a=i<=cur,cs=CS[s];return(
            <div key={s} style={{flex:1,textAlign:"center"}}><div style={{height:5,borderRadius:3,background:a?cs.color:T.borderLt,transition:"background .3s"}}/><div style={{fontSize:9,marginTop:5,color:a?cs.color:T.textLt,fontWeight:a?600:400}}>{cs.label}</div></div>
          )})}</div>
        </div>
        <div style={{display:"flex",borderBottom:`1px solid ${T.border}`,background:T.cardBg}}>
          {[{icon:IC.pin,l:"Get Directions",acc:true},{icon:IC.phone,l:"Call Reporter"},{icon:IC.msg,l:"Message"}].map((a,i)=>(
            <button key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"12px 8px",background:"none",border:"none",borderRight:i<2?`1px solid ${T.borderLt}`:"none",cursor:"pointer",fontFamily:"inherit",color:a.acc?T.brown:T.textMid,fontSize:11,fontWeight:a.acc?600:500}}>{a.icon}{a.l}</button>
          ))}
        </div>
        <div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}><Lbl>Description</Lbl><p style={{fontSize:14,lineHeight:1.65,color:T.text}}>{c.desc}</p></div>
        <div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}><Lbl>Reporter</Lbl>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:34,height:34,borderRadius:8,background:T.sand,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:600,color:T.brown}}>{c.reporter.name[0]}</div>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:4}}>{c.reporter.name}{c.reporter.verified&&<span style={{color:T.blue}}>{IC.shield}</span>}</div><div style={{fontSize:11,color:T.textLt}}>{c.reporter.phone}</div></div>
          </div>
        </div>
        <div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}><Lbl>Location</Lbl>
          <div style={{height:110,borderRadius:8,background:T.sand,border:`1px solid ${T.border}`,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{position:"absolute",inset:0,opacity:.08,background:`repeating-linear-gradient(0deg,transparent,transparent 24px,${T.brownLt} 24px,${T.brownLt} 25px),repeating-linear-gradient(90deg,transparent,transparent 24px,${T.brownLt} 24px,${T.brownLt} 25px)`}}/>
            <div style={{textAlign:"center",zIndex:1}}><div style={{fontSize:24}}>📍</div><div style={{fontSize:12,color:T.textMid,marginTop:3}}>{c.location}</div></div>
          </div>
        </div>
        <div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}><Lbl>Timeline</Lbl>
          {c.timeline.map((t,i)=>(<div key={i} style={{display:"flex",gap:10}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:14}}><div style={{width:8,height:8,borderRadius:"50%",background:i===c.timeline.length-1?st.color:T.border,flexShrink:0,marginTop:4}}/>{i<c.timeline.length-1&&<div style={{width:1,flex:1,background:T.borderLt,minHeight:18}}/>}</div>
            <div style={{paddingBottom:10}}><div style={{fontSize:13,fontWeight:500}}>{t.event}</div><div style={{fontSize:11,color:T.textLt}}>{t.by} · {t.time}</div></div>
          </div>))}
        </div>
        {c.updates.length>0&&<div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}><Lbl>Updates</Lbl>
          {c.updates.map((u,i)=>(<div key={i} style={{padding:"9px 12px",background:T.cream,borderRadius:8,marginBottom:5,border:`1px solid ${T.borderLt}`}}>
            <div style={{fontSize:13,lineHeight:1.5}}>{u.text}</div><div style={{fontSize:11,color:T.textLt,marginTop:3}}>{u.by} · {u.time}</div>
          </div>))}
        </div>}
        {isU&&c.status!=="RESCUED"&&<div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}>
          <div style={{display:"flex",gap:6}}><input value={upTxt} onChange={e=>setUpTxt(e.target.value)} placeholder="Post status update..." style={inp}/><button onClick={()=>postUp(c.id)} style={{...bp,padding:"10px 12px",minWidth:"auto"}}>{IC.send}</button></div>
        </div>}
        <div style={{padding:16,paddingBottom:28}}>
          {c.status==="REPORTED"&&<button onClick={()=>claim(c.id)} style={{...bp,width:"100%",padding:14,background:T.terracotta}}>Claim This Case</button>}
          {isU&&c.status!=="RESCUED"&&<div style={{display:"flex",gap:8}}>
            <button onClick={()=>advance(c.id)} style={{...bp,flex:1,padding:14}}>Advance → {CS[steps[Math.min(cur+1,4)]]?.label}</button>
            <button onClick={()=>setCases(p=>p.map(x=>x.id===c.id?{...x,status:"REPORTED",assignee:null,lockTimer:null}:x))} style={{...bo,padding:"14px 16px",color:T.terracotta,borderColor:T.terraBord}}>Release</button>
          </div>}
          {c.assignee&&!isU&&c.status!=="RESCUED"&&<button style={{...bo,width:"100%",padding:14}}>Offer Backup Support</button>}
        </div>
      </div>
    </div></Sh>);
  }

  // LOST/FOUND DETAIL
  if(lostId){
    const il=LOST.find(x=>x.id===lostId),ifo=FOUND.find(x=>x.id===lostId),item=il||ifo;
    if(!item){setLostId(null);return null}
    return(<Sh><div style={{height:"100%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center",padding:"12px 16px",background:T.warmWhite,borderBottom:`1px solid ${T.border}`}}>
        <button onClick={()=>{setLostId(null);setExpMatch(null)}} style={ib}>{IC.back}</button>
        <span style={{flex:1,textAlign:"center",fontSize:14,fontWeight:600,color:T.brown}}>{il?"Lost Pet":"Found Pet"}</span><div style={{width:28}}/>
      </div>
      <div style={{flex:1,overflow:"auto"}}>
        <div style={{height:200,background:T.sand}}><img src={item.photo} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>{e.target.style.display="none"}}/></div>
        <div style={{padding:16,background:T.cardBg,borderBottom:`1px solid ${T.border}`}}>
          <Hdg>{il?`${item.name} — ${item.animal}`:item.animal}</Hdg>
          <div style={{fontSize:12,color:T.textMid,marginTop:6,display:"flex",alignItems:"center",gap:4}}>{IC.pin} {item.location}</div>
          <div style={{fontSize:12,color:T.textLt,marginTop:2,display:"flex",alignItems:"center",gap:4}}>{IC.clock} {item.posted}</div>
          <p style={{fontSize:14,color:T.text,lineHeight:1.6,marginTop:12}}>{item.desc}</p>
        </div>
        {il&&item.matches&&<div style={{padding:16}}>
          <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:12}}><span style={{color:T.purple}}>{IC.ai}</span><span style={{fontSize:14,fontWeight:600,color:T.brown}}>AI Match Leads</span><span style={{fontSize:11,color:T.textLt}}>· {item.matches.length} potential</span></div>
          {item.matches.map(m=>{
            const cc=m.confidence>=70?T.green:m.confidence>=40?T.amber:T.terracotta,cb=m.confidence>=70?T.greenBg:m.confidence>=40?T.amberBg:T.terraBg,ex=expMatch===m.id;
            return(<div key={m.id} style={{background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:10,marginBottom:8,overflow:"hidden"}}>
              <div onClick={()=>setExpMatch(ex?null:m.id)} style={{padding:12,cursor:"pointer",display:"flex",gap:10,alignItems:"center"}}>
                <img src={m.photo} alt="" style={{width:52,height:52,borderRadius:8,objectFit:"cover",flexShrink:0}} onError={e=>{e.target.style.background=T.sand}}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}><span style={{fontSize:13,fontWeight:500}}>{m.animal}</span><span style={{fontSize:11,fontWeight:700,color:cc,background:cb,padding:"2px 8px",borderRadius:4}}>{m.confidence}%</span></div>
                  <div style={{fontSize:11,color:T.textMid}}>{m.foundLoc} · {m.foundTime}</div>
                </div>
                <div style={{transform:ex?"rotate(180deg)":"none",transition:"transform .2s",color:T.textLt}}>{IC.chev}</div>
              </div>
              {ex&&<div style={{borderTop:`1px solid ${T.borderLt}`,padding:12,animation:"fadeIn .2s ease"}}>
                <div style={{display:"flex",gap:8,marginBottom:12}}>
                  <div style={{flex:1}}><img src={item.photo} alt="" style={{width:"100%",height:90,objectFit:"cover",borderRadius:8}}/><div style={{fontSize:10,color:T.textLt,marginTop:4,textAlign:"center"}}>Your pet</div></div>
                  <div style={{flex:1}}><img src={m.photo} alt="" style={{width:"100%",height:90,objectFit:"cover",borderRadius:8}}/><div style={{fontSize:10,color:T.textLt,marginTop:4,textAlign:"center"}}>Found match</div></div>
                </div>
                <div style={{background:T.cream,border:`1px solid ${T.border}`,borderRadius:8,padding:10,marginBottom:10}}>
                  <div style={{fontSize:10,fontWeight:600,color:T.textMid,textTransform:"uppercase",letterSpacing:".3px",marginBottom:4,display:"flex",alignItems:"center",gap:3}}>{IC.ai} Why this match</div>
                  <div style={{fontSize:12,color:T.text,lineHeight:1.55}}>{m.reason}</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:10,fontSize:11,color:T.textMid}}>Found by: {m.finder}{m.verified&&<span style={{color:T.blue,display:"flex",alignItems:"center",gap:2}}>{IC.shield} Verified</span>}</div>
                <button style={{...bp,width:"100%",padding:11,fontSize:13}}>Contact Finder</button>
              </div>}
            </div>)})}
        </div>}
        <div style={{padding:"0 16px 28px"}}>{il?<button style={{...bp,width:"100%",padding:14,background:T.green}}>{IC.check} Mark as Reunited</button>:<button style={{...bp,width:"100%",padding:14}}>Safe In-App Contact</button>}</div>
      </div>
    </div></Sh>);
  }

  // MAIN
  return(<Sh><div style={{height:"100%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
    {/* Header */}
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 16px",background:T.warmWhite,borderBottom:`1px solid ${T.border}`}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{color:T.brown}}>{IC.paw}</div><span style={{fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:700,color:T.brown,letterSpacing:"-.3px"}}>PawNet</span></div>
      <div style={{display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:12,color:T.textMid,display:"flex",alignItems:"center",gap:3}}>{IC.pin} Chandigarh</span><div style={{width:6,height:6,borderRadius:"50%",background:T.green,marginLeft:5}}/><span style={{fontSize:10,color:T.green,fontWeight:600}}>Live</span></div>
    </div>
    <div style={{flex:1,overflow:"auto",paddingBottom:66}}>

      {/* RESCUE TAB */}
      {tab==="rescue"&&<div style={{animation:"fadeIn .25s ease"}}>
        <div style={{position:"sticky",top:0,zIndex:10,padding:"12px 16px",background:`rgba(251,247,242,.95)`,backdropFilter:"blur(8px)",borderBottom:`1px solid ${T.border}`}}>
          <button onClick={()=>setShowRep(true)} style={{width:"100%",background:`linear-gradient(135deg, ${T.terracotta}, #D4764A)`,color:"#fff",border:"none",borderRadius:10,padding:"14px 16px",fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:12,boxShadow:`0 4px 16px ${T.terracotta}33`,transition:"transform .15s"}}>
            <div style={{width:38,height:38,borderRadius:8,background:"rgba(255,255,255,.18)",display:"flex",alignItems:"center",justifyContent:"center"}}>{IC.alert}</div>
            <div style={{textAlign:"left"}}><div>Report Injured Animal</div><div style={{fontSize:11,fontWeight:400,opacity:.85,marginTop:1}}>30-second emergency report</div></div>
          </button>
        </div>
        <div style={{padding:"8px 16px",display:"flex",alignItems:"center",gap:5,borderBottom:`1px solid ${T.borderLt}`,overflowX:"auto"}}>
          {["ALL","CRITICAL","MODERATE","STABLE","RESOLVED"].map(f=>{const a=sevF===f,sv=SEV[f];return(
            <button key={f} onClick={()=>setSevF(f)} style={{padding:"5px 12px",borderRadius:20,border:`1.5px solid ${a?(sv?.color||T.brown):T.border}`,background:a?(sv?.bg||T.sand):T.warmWhite,color:a?(sv?.color||T.brown):T.textMid,fontSize:11,fontWeight:a?600:500,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",transition:"all .15s"}}>{f==="ALL"?"All":sv?.label}</button>
          )})}
          <div style={{marginLeft:"auto",display:"flex",gap:2,flexShrink:0}}>
            <button onClick={()=>setViewM("list")} style={{...ib,background:viewM==="list"?T.sand:"transparent",borderRadius:6,padding:5}}>{IC.list}</button>
            <button onClick={()=>setViewM("map")} style={{...ib,background:viewM==="map"?T.sand:"transparent",borderRadius:6,padding:5}}>{IC.map}</button>
          </div>
        </div>
        {viewM==="list"?<div style={{padding:"6px 16px"}}>
          <div style={{fontSize:10,color:T.textLt,fontWeight:500,textTransform:"uppercase",letterSpacing:".5px",padding:"8px 0 4px"}}>{filtered.length} cases · sorted by severity</div>
          {filtered.map((c,i)=><RCard key={c.id} c={c} i={i} onOpen={()=>setDetId(c.id)} onClaim={()=>claim(c.id)}/>)}
        </div>:
        <div style={{height:480,background:T.sand,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,opacity:.06,background:`repeating-linear-gradient(0deg,transparent,transparent 28px,${T.brownLt} 28px,${T.brownLt} 29px),repeating-linear-gradient(90deg,transparent,transparent 28px,${T.brownLt} 28px,${T.brownLt} 29px)`}}/>
          {filtered.filter(c=>c.severity!=="RESOLVED").map((c,i)=>{const sv=SEV[c.severity];return(
            <div key={c.id} onClick={()=>setDetId(c.id)} style={{position:"absolute",top:55+i*95,left:25+(i%3)*110,cursor:"pointer",background:T.cardBg,borderRadius:8,padding:"8px 10px",boxShadow:T.shadowMd,borderLeft:`3px solid ${sv.color}`,fontSize:11,maxWidth:155}}>
              <div style={{fontWeight:600,color:sv.color,fontSize:10,textTransform:"uppercase"}}>{sv.label}</div>
              <div style={{fontWeight:500,marginTop:2,color:T.text}}>{c.animal.split("—")[0].trim()}</div>
              <div style={{color:T.textLt,fontSize:10,marginTop:1}}>{c.dist}km</div>
            </div>
          )})}
          <div style={{position:"absolute",top:"44%",left:"47%",zIndex:3}}><div style={{width:14,height:14,borderRadius:"50%",background:T.blue,border:"3px solid #fff",boxShadow:`0 0 0 6px ${T.blue}33`}}/></div>
          <div style={{position:"absolute",bottom:14,left:14,right:14,background:T.cardBg,borderRadius:8,padding:"9px 14px",display:"flex",alignItems:"center",gap:6,boxShadow:T.shadow}}>
            <span style={{fontSize:11,color:T.textMid,fontWeight:500}}>Radius:</span>
            {["1","3","5","10"].map(r=><button key={r} onClick={()=>setMapR(r)} style={{padding:"4px 10px",borderRadius:20,fontSize:11,fontWeight:500,cursor:"pointer",fontFamily:"inherit",border:`1px solid ${mapR===r?T.brown:T.border}`,background:mapR===r?T.brown:T.warmWhite,color:mapR===r?"#fff":T.textMid}}>{r}km</button>)}
          </div>
        </div>}
      </div>}

      {/* NEARBY TAB */}
      {tab==="nearby"&&<div style={{animation:"fadeIn .25s ease"}}>
        <div style={{height:"calc(100vh - 130px)",background:T.sand,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,opacity:.06,background:`repeating-linear-gradient(0deg,transparent,transparent 28px,${T.brownLt} 28px,${T.brownLt} 29px),repeating-linear-gradient(90deg,transparent,transparent 28px,${T.brownLt} 28px,${T.brownLt} 29px)`}}/>
          {cases.filter(c=>c.severity!=="RESOLVED").map((c,i)=>{const sv=SEV[c.severity];return(
            <div key={c.id} onClick={()=>setDetId(c.id)} style={{position:"absolute",top:70+i*100+(i%2)*35,left:35+(i*80)%280,cursor:"pointer",zIndex:2}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:sv.color,border:`3px solid ${T.warmWhite}`,boxShadow:"0 2px 8px rgba(0,0,0,.15)",display:"flex",alignItems:"center",justifyContent:"center"}}><svg viewBox="0 0 24 24" fill="#fff" width="13" height="13"><path d="M8.35 3C9.53 2.83 10.78 4.12 11.14 5.9C11.5 7.67 10.85 9.25 9.67 9.43C8.5 9.6 7.24 8.31 6.88 6.54C6.5 4.76 7.18 3.18 8.35 3M15.5 3C16.69 3.18 17.35 4.76 17 6.54C16.64 8.31 15.38 9.6 14.21 9.43C13.03 9.25 12.38 7.67 12.74 5.9C13.1 4.12 14.34 2.83 15.5 3M3 7.6C4.14 7.11 5.69 8 6.5 9.55C7.26 11.13 7 12.79 5.87 13.28C4.74 13.77 3.2 12.89 2.41 11.31C1.63 9.73 1.86 8.08 3 7.6M21 7.6C22.14 8.08 22.37 9.73 21.59 11.31C20.8 12.89 19.26 13.77 18.13 13.28C17 12.79 16.74 11.13 17.5 9.55C18.31 8 19.86 7.11 21 7.6M12 22C7.5 22 5.27 17.79 7.14 15.31C8.21 13.89 9.42 12.5 12 12.5C14.58 12.5 15.79 13.89 16.86 15.31C18.73 17.79 16.5 22 12 22"/></svg></div>
              <div style={{background:T.cardBg,borderRadius:6,padding:"4px 8px",marginTop:4,boxShadow:T.shadow,fontSize:10,fontWeight:500,textAlign:"center",whiteSpace:"nowrap"}}>{c.animal.split("—")[0].trim()} · {c.dist}km</div>
            </div>
          )})}
          <div style={{position:"absolute",top:"46%",left:"46%",zIndex:3}}><div style={{width:14,height:14,borderRadius:"50%",background:T.blue,border:`3px solid ${T.warmWhite}`,boxShadow:`0 0 0 6px ${T.blue}33`}}/></div>
          <div style={{position:"absolute",top:14,left:14,right:14,background:T.cardBg,borderRadius:8,padding:"10px 14px",display:"flex",alignItems:"center",gap:6,boxShadow:T.shadow,zIndex:4}}>
            <span style={{fontSize:11,fontWeight:500,color:T.textMid}}>Radius:</span>
            {["0.5","1","3","5","10"].map(r=><button key={r} onClick={()=>setMapR(r)} style={{padding:"4px 9px",borderRadius:20,fontSize:11,fontWeight:500,cursor:"pointer",fontFamily:"inherit",border:`1px solid ${mapR===r?T.brown:T.border}`,background:mapR===r?T.brown:T.warmWhite,color:mapR===r?"#fff":T.textMid,transition:"all .15s"}}>{r}km</button>)}
            <span style={{marginLeft:"auto",fontSize:10,color:T.textLt}}>{cases.filter(c=>c.severity!=="RESOLVED").length} active</span>
          </div>
        </div>
      </div>}

      {/* COMMUNITY TAB */}
      {tab==="community"&&<div style={{animation:"fadeIn .25s ease"}}>
        <div style={{padding:"14px 16px 0"}}>
          <Hdg>Community</Hdg>
          <div style={{display:"flex",background:T.sand,borderRadius:8,padding:3,marginTop:12}}>
            {["lost","found","adoption"].map(t=><button key={t} onClick={()=>setComTab(t)} style={{flex:1,padding:"8px 4px",borderRadius:6,border:"none",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:"inherit",textTransform:"capitalize",background:comTab===t?T.cardBg:"transparent",color:comTab===t?T.brown:T.textMid,boxShadow:comTab===t?T.shadow:"none",transition:"all .15s"}}>{t==="lost"?"Lost Pets":t==="found"?"Found Pets":"Adoption"}</button>)}
          </div>
        </div>
        <div style={{padding:"10px 16px"}}>
          {comTab==="lost"&&LOST.map((it,i)=><CCard key={it.id} item={it} type="lost" i={i} onOpen={()=>setLostId(it.id)}/>)}
          {comTab==="found"&&FOUND.map((it,i)=><CCard key={it.id} item={it} type="found" i={i} onOpen={()=>setLostId(it.id)}/>)}
          {comTab==="adoption"&&ADOPT.map((it,i)=><div key={it.id} style={{background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:10,marginBottom:8,padding:12,cursor:"pointer",animation:`fadeUp .25s ease ${i*.04}s both`}}>
            <div style={{display:"flex",gap:10}}><img src={it.photo} alt="" style={{width:60,height:60,borderRadius:8,objectFit:"cover",flexShrink:0}} onError={e=>{e.target.style.background=T.sand}}/>
              <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.brown}}>{it.name} — {it.animal}</div><div style={{fontSize:12,color:T.textMid,marginTop:2}}>Age: {it.age}</div><div style={{fontSize:12,color:T.textMid,display:"flex",alignItems:"center",gap:2}}>{it.shelter}{it.verified&&<span style={{color:T.blue}}>{IC.shield}</span>}</div></div>
            </div>
            <p style={{fontSize:13,color:T.textMid,lineHeight:1.5,marginTop:8}}>{it.desc}</p>
          </div>)}
        </div>
      </div>}

      {/* PROFILE TAB */}
      {tab==="profile"&&<div style={{padding:16,animation:"fadeIn .25s ease"}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:20}}>
          <div style={{width:54,height:54,borderRadius:12,background:`linear-gradient(135deg, ${T.brown}, ${T.brownMid})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:22,fontWeight:700}}>V</div>
          <div><Hdg style={{fontSize:18}}>Volunteer</Hdg><div style={{fontSize:12,color:T.textMid,display:"flex",alignItems:"center",gap:3,marginTop:3}}><span style={{color:T.blue}}>{IC.shield}</span> Verified Rescuer · Chandigarh</div></div>
        </div>
        <div style={{background:T.greenBg,border:`1px solid ${T.greenBord}`,borderRadius:10,padding:"12px 14px",marginBottom:16,fontSize:13,color:"#2D5A3F"}}>You helped <strong>3 animals</strong> this week. Thank you for making a difference.</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:18}}>
          {[{l:"Rescued",v:"12"},{l:"Active",v:"2"},{l:"Avg Time",v:"7m"}].map((s,i)=><div key={i} style={{background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:10,padding:"14px 8px",textAlign:"center"}}><div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:T.brown}}>{s.v}</div><div style={{fontSize:10,color:T.textLt,marginTop:2}}>{s.l}</div></div>)}
        </div>
        <Lbl>Case History</Lbl>
        <div style={{display:"flex",gap:6,marginBottom:16}}>
          {[{l:"Resolved",c:10,cl:T.green},{l:"Assigned",c:2,cl:T.amber},{l:"Released",c:1,cl:T.textMid}].map((h,i)=><div key={i} style={{flex:1,background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:8,padding:"10px",textAlign:"center"}}><div style={{fontSize:16,fontWeight:700,color:h.cl}}>{h.c}</div><div style={{fontSize:10,color:T.textLt}}>{h.l}</div></div>)}
        </div>
        <div style={{background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:10,padding:14,marginBottom:16,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:42,height:42,borderRadius:10,background:`linear-gradient(135deg,${T.terraBg},${T.amberBg})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🔥</div>
          <div><div style={{fontSize:14,fontWeight:600,color:T.brown}}>7-Day Rescue Streak</div><div style={{fontSize:12,color:T.textMid}}>Active every day this week</div></div>
        </div>
        {[{l:"Notification Settings",s:"Radius, frequency, case types"},{l:"Verification Status",s:"Volunteer verified ✓"},{l:"Push Radius",s:"Current: 5 km"},{l:"About PawNet",s:"v3.0 · Rescue Network"}].map((it,i)=><div key={i} style={{background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:10,padding:"12px 14px",marginBottom:6,display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer"}}><div><div style={{fontSize:13,fontWeight:500,color:T.text}}>{it.l}</div><div style={{fontSize:11,color:T.textLt}}>{it.s}</div></div><span style={{color:T.textLt}}>{IC.right}</span></div>)}
      </div>}
    </div>

    {/* Bottom nav */}
    <div style={{position:"absolute",bottom:0,left:0,right:0,background:T.warmWhite,borderTop:`1px solid ${T.border}`,display:"flex",padding:"5px 0 10px",zIndex:20}}>
      {[{k:"rescue",icon:IC.paw,l:"Rescue",acc:true},{k:"nearby",icon:IC.map,l:"Nearby"},{k:"community",icon:IC.community,l:"Community"},{k:"profile",icon:IC.user,l:"Profile"}].map(t=>(
        <button key={t.k} onClick={()=>setTab(t.k)} style={{flex:1,background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,fontFamily:"inherit",padding:"3px 0",color:tab===t.k?(t.acc?T.brown:T.brown):T.textLt,fontSize:10,fontWeight:tab===t.k?600:400,transition:"color .15s"}}>{t.icon}{t.l}</button>
      ))}
    </div>
  </div>

  {/* REPORT MODAL */}
  {showRep&&<div style={{position:"absolute",inset:0,background:"rgba(45,31,22,.4)",zIndex:100,display:"flex",alignItems:"flex-end"}} onClick={()=>!repOk&&setShowRep(false)}>
    <div onClick={e=>e.stopPropagation()} style={{width:"100%",background:T.warmWhite,borderRadius:"18px 18px 0 0",padding:"20px 16px 32px",animation:"slideUp .25s ease",maxHeight:"92%",overflowY:"auto"}}>
      {repOk?<div style={{textAlign:"center",padding:"40px 0",animation:"fadeIn .25s ease"}}>
        <div style={{width:52,height:52,borderRadius:"50%",background:T.greenBg,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",color:T.green}}>{IC.check}</div>
        <Hdg style={{fontSize:22}}>Case Reported</Hdg><div style={{fontSize:13,color:T.textMid,marginTop:6}}>Nearby rescuers have been notified.</div>
      </div>:<>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <Hdg style={{fontSize:20}}>Report Emergency</Hdg><button onClick={()=>setShowRep(false)} style={ib}>{IC.close}</button>
        </div>
        <div style={{marginBottom:14}}><label style={lb}>Severity *</label>
          <div style={{display:"flex",gap:6}}>{["CRITICAL","MODERATE","STABLE"].map(s=>{const sv=SEV[s],a=rf.sev===s;return(
            <button key={s} onClick={()=>setRf(p=>({...p,sev:s}))} style={{flex:1,padding:"10px 6px",borderRadius:8,border:`1.5px solid ${a?sv.color:T.border}`,background:a?sv.bg:T.warmWhite,cursor:"pointer",fontFamily:"inherit",textAlign:"center",transition:"all .15s"}}><div style={{fontSize:12,fontWeight:600,color:a?sv.color:T.textMid}}>{sv.ic} {sv.label}</div></button>
          )})}</div>
        </div>
        <div style={{marginBottom:14}}><label style={lb}>Name *</label><input value={rf.name} onChange={e=>setRf(p=>({...p,name:e.target.value}))} placeholder="First name or alias" style={inp}/></div>
        <div style={{marginBottom:14}}><label style={lb}>Phone + OTP *</label>
          <div style={{display:"flex",gap:6}}><input value={rf.phone} onChange={e=>setRf(p=>({...p,phone:e.target.value}))} placeholder="+91 98XXX XXXXX" type="tel" style={{...inp,flex:1}}/>
            {otpSt==="idle"&&<button onClick={()=>setOtpSt("sent")} style={{...bo,padding:"10px 14px",fontSize:12,fontWeight:600}}>Send OTP</button>}
            {otpSt!=="idle"&&<input value={rf.otp} onChange={e=>{setRf(p=>({...p,otp:e.target.value}));if(e.target.value.length===4)setOtpSt("verified")}} placeholder="OTP" maxLength={4} style={{...inp,width:72,textAlign:"center",borderColor:otpSt==="verified"?T.green:T.border,background:otpSt==="verified"?T.greenBg:T.warmWhite}}/>}
          </div>
          {otpSt==="sent"&&<div style={{fontSize:10,color:T.textLt,marginTop:4}}>OTP sent. Resend in 60s.</div>}
          {otpSt==="verified"&&<div style={{fontSize:10,color:T.green,marginTop:4,display:"flex",alignItems:"center",gap:2}}>{IC.check} Verified</div>}
        </div>
        <div style={{marginBottom:14}}><label style={lb}>Location</label>
          <div style={{...inp,display:"flex",alignItems:"center",gap:6,background:T.cream,color:T.text,fontSize:13}}><span style={{color:T.green}}>{IC.pin}</span>Auto-detected: Sector 17, Chandigarh</div>
          <div style={{fontSize:10,color:T.textLt,marginTop:3}}>GPS auto-detected. Tap to adjust.</div>
        </div>
        <div style={{marginBottom:14}}><label style={lb}>Photo (optional)</label>
          <button onClick={()=>setRf(p=>({...p,photos:Math.min(p.photos+1,3)}))} style={{width:"100%",border:`1.5px dashed ${T.border}`,borderRadius:8,padding:16,display:"flex",alignItems:"center",justifyContent:"center",gap:6,cursor:"pointer",background:T.cream,fontFamily:"inherit",color:T.textMid,fontSize:12}}>{IC.cam}{rf.photos>0?`${rf.photos}/3 photos`:"Camera or gallery · Max 3"}</button>
        </div>
        <div style={{marginBottom:18}}><label style={lb}>Description (optional)</label>
          <textarea value={rf.desc} onChange={e=>setRf(p=>({...p,desc:e.target.value}))} placeholder="Any details to help rescuers?" maxLength={200} rows={3} style={{...inp,resize:"none",lineHeight:1.55}}/>
          <div style={{fontSize:10,color:T.textLt,textAlign:"right",marginTop:3}}>{rf.desc.length}/200</div>
        </div>
        <button onClick={submitRep} disabled={!rf.name||otpSt!=="verified"} style={{...bp,width:"100%",padding:14,fontSize:15,background:(!rf.name||otpSt!=="verified")?T.border:T.terracotta,cursor:(!rf.name||otpSt!=="verified")?"not-allowed":"pointer"}}>Submit Report</button>
      </>}
    </div>
  </div>}
  </Sh>);
}

function RCard({c,i,onOpen,onClaim}){
  const sv=SEV[c.severity],st=CS[c.status],urg=c.severity==="CRITICAL"&&c.status==="REPORTED";
  return(<div onClick={onOpen} style={{background:T.cardBg,border:`1px solid ${urg?sv.brd:T.border}`,borderLeft:`3.5px solid ${sv.color}`,borderRadius:10,marginBottom:8,overflow:"hidden",cursor:"pointer",animation:`fadeUp .25s ease ${i*.04}s both`,boxShadow:T.shadow,transition:"transform .15s,box-shadow .15s"}}>
    <div style={{display:"flex",gap:10,padding:"11px 12px 8px"}}>
      <img src={c.photo} alt="" style={{width:56,height:56,borderRadius:8,objectFit:"cover",flexShrink:0,background:T.sand}} onError={e=>{e.target.style.display="none"}}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:14,fontWeight:600,color:T.text,marginBottom:3}}>{c.animal}</div>
        <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:5,marginBottom:4}}>
          <span style={{fontSize:10,fontWeight:600,color:sv.color,background:sv.bg,padding:"2px 8px",borderRadius:20}}>{sv.ic} {sv.label}</span>
          <span style={{fontSize:10,fontWeight:500,color:st.color,padding:"2px 8px",borderRadius:20,background:`${st.color}12`}}>{st.label}</span>
        </div>
        <div style={{display:"flex",gap:10,fontSize:11,color:T.textMid}}>
          <span style={{display:"flex",alignItems:"center",gap:2}}>{IC.pin}{c.dist}km</span>
          <span style={{display:"flex",alignItems:"center",gap:2,color:urg?T.terracotta:T.textMid,fontWeight:urg?600:400}}>{IC.clock}{c.time}m{urg&&" — URGENT"}</span>
        </div>
      </div>
    </div>
    {c.assignee&&<div style={{padding:"6px 12px",background:T.cream,borderTop:`1px solid ${T.borderLt}`,fontSize:10,color:T.textMid,display:"flex",alignItems:"center",gap:3}}>
      {IC.lock}{c.assignee.name}{c.assignee.org&&` · ${c.assignee.org}`}{c.assignee.verified&&<span style={{color:T.blue}}>{IC.shield}</span>}{c.lockTimer!=null&&<span style={{color:T.amber,marginLeft:"auto"}}>{c.lockTimer}m</span>}
    </div>}
    <div style={{display:"flex",borderTop:`1px solid ${T.borderLt}`}}>
      <button onClick={e=>{e.stopPropagation()}} style={mb}><span style={{color:T.brown,display:"flex"}}>{IC.pin}</span>Navigate</button>
      <button onClick={e=>{e.stopPropagation()}} style={mb}><span style={{color:T.textMid,display:"flex"}}>{IC.phone}</span>Contact</button>
      {c.status==="REPORTED"?<button onClick={e=>{e.stopPropagation();onClaim()}} style={{...mb,color:T.terracotta,fontWeight:600}}>{IC.check} Claim</button>
       :<button onClick={e=>{e.stopPropagation();onOpen()}} style={mb}>{IC.list} Details</button>}
    </div>
  </div>);
}

function CCard({item,type,i,onOpen}){
  return(<div onClick={onOpen} style={{background:T.cardBg,border:`1px solid ${T.border}`,borderRadius:10,marginBottom:8,padding:12,cursor:"pointer",animation:`fadeUp .25s ease ${i*.04}s both`,boxShadow:T.shadow}}>
    <div style={{display:"flex",gap:10}}>
      <img src={item.photo} alt="" style={{width:54,height:54,borderRadius:8,objectFit:"cover",flexShrink:0}} onError={e=>{e.target.style.background=T.sand}}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:13,fontWeight:600,color:T.brown}}>{type==="lost"?`${item.name} — ${item.animal}`:item.animal}</div>
        <div style={{fontSize:11,color:T.textMid,display:"flex",alignItems:"center",gap:3,marginTop:3}}>{IC.pin}{item.location}</div>
        <div style={{fontSize:11,color:T.textLt,marginTop:1}}>{item.posted}</div>
      </div>
      {type==="lost"&&item.matches&&<div style={{display:"flex",alignItems:"center",gap:2}}><span style={{color:T.purple}}>{IC.ai}</span><span style={{fontSize:10,fontWeight:600,color:T.purple}}>{item.matches.length}</span></div>}
      {(item.verified||item.owner)&&<span style={{color:T.blue,display:"flex",alignItems:"center"}}>{IC.shield}</span>}
    </div>
  </div>);
}

const ib={background:"none",border:"none",cursor:"pointer",padding:4,display:"flex",color:T.textMid};
const inp={width:"100%",border:`1.5px solid ${T.border}`,borderRadius:8,padding:"11px 12px",fontSize:14,fontFamily:"inherit",color:T.text,background:T.warmWhite,transition:"border-color .15s"};
const lb={display:"block",fontSize:11,fontWeight:600,color:T.textMid,marginBottom:5};
const bp={background:T.brown,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:6};
const bo={background:T.warmWhite,color:T.brown,border:`1.5px solid ${T.border}`,borderRadius:8,fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:5};
const mb={flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:3,padding:"9px 4px",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:10,fontWeight:500,color:T.textMid};
