import {useEffect,useRef,useState,useCallback} from "react";
import {createPianoEngine} from "../components/pianoAudio";
import Portrait from "./Portrait";
import {languages,speech,napoli} from "./avatarSpeech";
import "./MiniArtur.css";

// Brasileirão 2003–2024, placares e estatísticas calculados a partir de
// https://github.com/adaoduque/Brasileirao_Dataset/blob/master/campeonato-brasileiro-full.csv
import facts from "./flamengo.json";

const lines=["tap","tap2","tap3"];
const selector="#trajetoria,#folha-2,#folha-4,#projetos,#obra-1,#obra-3,#conquistas,#contato";
const melody=[60,64,67,72,71,67,64,62,65,69,67,64,60];
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));

export default function MiniArtur({reaction}) {
  const [lang,setLang]=useState(()=>Math.max(0,languages.indexOf(localStorage.getItem("mini-language"))));
  const [line,setLine]=useState("hello");
  const [flamengo,setFlamengo]=useState(false);
  const pool=useRef([]), napoliIndex=useRef(0);
  const [pose,setPose]=useState("idle");
  const [pos,setPos]=useState(null);
  const box=useRef(null), drag=useRef(null), taps=useRef(0);
  const speechTimer=useRef(),poseTimer=useRef(),concert=useRef(null);
  const say=useCallback((key,win=false)=>{
    clearTimeout(speechTimer.current);
    if(key==="obra-3"){
      if(!pool.current.length) pool.current=facts.slice();
      const i=Math.floor(Math.random()*pool.current.length);
      setLine(pool.current.splice(i,1)[0]);
    } else setLine(key);
    speechTimer.current=setTimeout(()=>setLine(null),key==="obra-3"?8500:4100);
    if(win){
      clearTimeout(poseTimer.current);
      setPose("party");
      poseTimer.current=setTimeout(()=>setPose("idle"),2300);
    }
  },[]);
  useEffect(()=>{
    if(reaction) say(reaction.line,reaction.win);
  },[reaction,say]);
  const stop=useCallback(()=>{
    if(!concert.current) return;
    concert.current.ids.forEach(clearTimeout);
    concert.current.audio.dispose();
    concert.current=null;
    setPose("idle");
  },[]);
  function play(){
    stop();
    clearTimeout(poseTimer.current);
    setPose("piano");
    say("piano");
    const audio=createPianoEngine(),ids=[];
    concert.current={audio,ids};
    const later=(fn,ms)=>ids.push(setTimeout(fn,ms));
    melody.forEach((note,i)=>{
      function hit(){
        audio.noteOn(note).catch(()=>{if(concert.current?.audio===audio){stop();say("mute")}});
        later(()=>audio.noteOff(note),i===melody.length-1?780:210);
      }
      if(!i) hit(); else later(hit,i*255);
    });
    later(stop,4300);
  }
  function move(x,y){
    const el=box.current;
    const left=clamp(x,4,innerWidth-el.offsetWidth-4);
    const top=clamp(y,4,innerHeight-el.offsetHeight-4);
    setPos({left,top,right:"auto",bottom:"auto"});
  }
  function release(){
    const a=box.current.getBoundingClientRect();
    const b=document.querySelector(".al-links a:last-child").getBoundingClientRect();
    if(b.top<innerHeight && b.bottom>0 && Math.hypot(a.x+a.width/2-b.x-b.width/2,a.y+a.height/2-b.y-b.height/2)<105){
      move(b.right-a.width,b.top-a.height-5);
      play();
    } else if(lang===1 && !flamengo){
      say({1:napoli[napoliIndex.current++%napoli.length]});
    } else say(flamengo?"obra-3":lines[taps.current++%lines.length]);
  }
  useEffect(()=>{
    const nodes=Array.from(document.querySelectorAll(selector));
    let current="",frame;
    say("hello");
    function check(){
      frame=null;
      const active=nodes.filter(n=>n.getBoundingClientRect().top<innerHeight*.6).at(-1)?.id||"";
      box.current.dataset.zone=active==="contato"?"footer":active?"page":"cover";
      if(active===current) return;
      current=active;
      setFlamengo(active==="obra-3");
      if(active && !drag.current && !concert.current) say(active);
    }
    function scroll(){
      if(!frame) frame=requestAnimationFrame(check);
    }
    function resize(){
      scroll();
      const rect=box.current.getBoundingClientRect();
      if(rect.bottom>innerHeight || rect.right>innerWidth) move(rect.x,rect.y);
    }
    function interact(e){
      if(e.target.closest(".al-seal[aria-expanded=false]")) say("letter");
      if(e.target.closest(".al-prizes details:not([open]) summary")) say("award");
    }
    check();
    window.addEventListener("scroll",scroll,{passive:true});
    window.addEventListener("resize",resize);
    document.addEventListener("click",interact,true);
    return ()=>{
      cancelAnimationFrame(frame);
      clearTimeout(speechTimer.current);
      clearTimeout(poseTimer.current);
      stop();
      window.removeEventListener("scroll",scroll);
      window.removeEventListener("resize",resize);
      document.removeEventListener("click",interact,true);
    };
  },[say,stop]);
  const right=pos && pos.left+box.current?.offsetWidth/2>innerWidth/2;
  return <aside ref={box} className="mini-artur" style={pos||undefined} data-flamengo={flamengo} data-placed={!!pos} data-pose={pose} data-right={!!right} aria-label="Mini Artur">
    {line && <span className="mini-bubble" role="status" lang={languages[lang]}>{(typeof line==="string"?speech[line]:line)[lang]}</span>}
    <button className="mini-drag" aria-label="Mini Artur. Arraste ou mova com as setas. Toque para conversar." onPointerDown={e=>{
      stop();
      const rect=box.current.getBoundingClientRect();
      drag.current={x:e.clientX-rect.left,y:e.clientY-rect.top};
      e.currentTarget.setPointerCapture(e.pointerId);
      setLine(null);
    }} onPointerMove={e=>{
      if(drag.current) move(e.clientX-drag.current.x,e.clientY-drag.current.y);
    }} onPointerUp={()=>{if(drag.current)release();drag.current=null}}
    onPointerCancel={()=>{drag.current=null}}
    onKeyDown={e=>{
      const dir={ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowRight:[1,0]}[e.key];
      if(!dir)return;
      e.preventDefault();
      const r=box.current.getBoundingClientRect();
      move(r.x+dir[0]*24,r.y+dir[1]*24);
    }} onClick={e=>{if(!e.detail)release()}}>
      <Portrait flamengo={flamengo} language={lang} pose={pose}/>
    </button>
    <button className="mini-lang" aria-label="Trocar idioma do avatar entre português, italiano e inglês" title="Português · Italiano · English" onClick={()=>{
      const next=(lang+1)%3;
      localStorage.setItem("mini-language",languages[next]);
      setLang(next);
      if(!flamengo) say("switch");
      else if(!Array.isArray(line)) say("obra-3");

    }}>{["PT","IT","EN"][lang]} ↻</button>
  </aside>;
}
