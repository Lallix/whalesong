/* ---------- sound and mic ---------- */
let ac,an,stream,buf,finger=false,fy=null,session=0,recorder,chunks=[],recUrl;
const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();return ac.resume()};
async function mic(){
 await audio();if(stream&&stream.active)return;
 if(!navigator.mediaDevices?.getUserMedia)throw new Error('none');
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 an=ac.createAnalyser();an.fftSize=2048;buf=new Float32Array(2048);ac.createMediaStreamSource(stream).connect(an);
}
function micOff(){try{if(recorder&&recorder.state!=='inactive')recorder.stop()}catch(e){}stream?.getTracks().forEach(t=>t.stop());stream=null;an=null}
const rms=()=>{if(!an)return 0;an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;return Math.sqrt(s/buf.length)};
/* YIN pitch detection: returns a MIDI note number, or null when nobody is singing */
function yin(b,sr){
 let e=0;for(const v of b)e+=v*v;if(Math.sqrt(e/b.length)<.006)return null;
 const W=1024,max=Math.min(1000,Math.floor(sr/65)),min=Math.floor(sr/1200),d=new Float32Array(max+1);let run=0,tau=-1;
 for(let t=1;t<=max;t++){let s=0;for(let i=0;i<W;i++){const x=b[i]-b[i+t];s+=x*x}run+=s;d[t]=run?s*t/run:1}
 for(let t=min;t<max;t++)if(d[t]<.15){while(t+1<max&&d[t+1]<d[t])t++;tau=t;break}
 if(tau<0)return null;
 const a=d[tau-1],c=d[tau+1],m=d[tau],q=a+c-2*m,f=sr/(tau+(q?(a-c)/(2*q):0));
 return 69+12*Math.log2(f/440);
}
const pitch=()=>{if(!an)return null;an.getFloatTimeDomainData(buf);return yin(buf,ac.sampleRate)};
function tone(m,at,dur,to){
 const g=ac.createGain(),f=440*2**((m-69)/12);g.connect(ac.destination);
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.3,at+.015);g.gain.exponentialRampToValueAtTime(to!=null?.2:.09,at+dur*.85);g.gain.linearRampToValueAtTime(0,at+dur);
 [[1,'triangle',1],[2,'sine',.3],[3,'sine',.1]].forEach(([h,ty,v])=>{const o=ac.createOscillator(),k=ac.createGain();o.type=ty;k.gain.value=v;o.frequency.setValueAtTime(f*h,at);if(to!=null)o.frequency.exponentialRampToValueAtTime(440*2**((to-69)/12)*h,at+dur);o.connect(k).connect(g);o.start(at);o.stop(at+dur+.05);live.push(o)});
}
let live=[];const hush=()=>{live.forEach(o=>{try{o.stop()}catch(e){}});live=[]};
const chime=()=>{if(ac)[72,76,79,84].forEach((m,i)=>tone(m,ac.currentTime+i*.09,.35))};
