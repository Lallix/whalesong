/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wait=ms=>new Promise(r=>setTimeout(r,ms));
const NN=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],nname=m=>NN[((Math.round(m)%12)+12)%12]+(Math.floor(Math.round(m)/12)-1);
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const whale=(c='whale')=>`<svg class="${c}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 124 84" width="248" height="168" aria-hidden="true"><path d="M114 50C114 70 90 78 64 76 42 74 28 64 20 48 16 40 12 36 5 34 3 25 9 19 16 21 16 12 24 8 31 12 33 21 28 28 29 35 37 26 52 18 74 18 100 18 114 32 114 50Z" fill="#5140c9"/><path d="M113 55C108 71 88 78 64 76 48 75 36 69 28 60 54 68 88 67 113 55Z" fill="#f4f0ff"/><path d="M50 66c4 4 6 7 6 10M66 67c3 3 4 6 4 9M82 66c2 3 2 6 1 8" stroke="#c3b5f2" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M66 56C64 70 54 80 45 78 45 66 53 57 66 56Z" fill="#38289a"/><circle cx="93" cy="41" r="6" fill="#fff"/><circle cx="95" cy="41" r="3.6" fill="#1d1147"/><circle cx="96.3" cy="39.6" r="1.2" fill="#fff"/><circle cx="86" cy="52" r="4" fill="#ff9ccb"/><path d="M112 51c-5 5-12 6-17 3" stroke="#1d1147" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M76 15C76 8 70 5 66 7M76 15C76 8 82 5 86 7" stroke="#f4f0ff" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`;
const ic={sing:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',breath:'<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h6"/>',learn:'<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',friends:'<circle cx="8" cy="8" r="4"/><path d="M1 21c0-5 3-7 7-7s7 2 7 7M16 4a4 4 0 0 1 0 8M18 14c3 1 5 3 5 7"/>',me:'<circle cx="12" cy="8" r="5"/><path d="M3 22c0-6 4-8 9-8s9 2 9 8"/>',flame:'<path fill="currentColor" d="M12 2c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-3 1-6 1-10z"/>',pearl:'<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M7 11a5 5 0 0 1 4-4"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,2800)};

/* ---------- saved progress (this phone only) ---------- */
const KEY='whalesong.v1';let S={name:'',lo:0,hi:0,best:{},tries:{},pearls:0,streak:0,last:'',count:0,days:[],friends:[]};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const streak=()=>S.last===day()||S.last===day(-1)?S.streak:0,today=()=>S.last===day()?S.count:0;
const starsOf=s=>s>=85?3:s>=65?2:s>=35?1:0;
const passed=id=>(S.best[id]||0)>=35,open=i=>i===0||passed(LESSONS[i].id)||passed(LESSONS[i-1].id);
const byId=id=>LESSONS.find(l=>l.id===id);
