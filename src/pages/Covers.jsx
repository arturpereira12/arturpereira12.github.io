import { useEffect, useRef, useState } from "react";
import { createPianoEngine } from "../components/pianoAudio";
import "./Covers.css";

const options = { palco:"Palco", mosaico:"Mosaico", cartas:"Cartas" };
const base = import.meta.env.BASE_URL;

const scenes = [
  ["pao-de-acucar","Pão de Açúcar visto do alto",true],
  ["claustro","Mosaico de azulejos no claustro",true],
  ["praia","Barco na praia",true],
  ["piano","Piano",true],
  ["controle","Artur criança com o controle de videogame"],
  ["arco","Arco de pedra contra o céu azul"],
  ["voo","Voo ao pôr do sol"],
  ["ponte","Ponte entre as árvores"],
  ["casa","Fachada vermelha com vasos de cactos"],
  ["terno","Artur criança de terno"],
  ["rio","Barco no rio"],
  ["parque","Estátua no parque"],
  ["gato","Gato descansando num galho"],
  ["brasil","Pintura da bandeira brasileira"],
  ["dunas","Dunas à beira-mar"],
  ["fantasia","Artur fantasiado de super-herói"],
  ["trilha","Caminho entre as árvores"],
  ["noite","Detalhe de A Noite Estrelada, de Van Gogh"],
  ["mirante","Vista dos morros",true],
].map(([name,title,wide])=>({title,wide,image:(name==="claustro"?"":"album/")+name+".jpg"}));
const stageScenes=scenes.slice(0,4);

function Stage({index,select,reactTo}) {
  const engine = useRef();
  const timers = useRef([]);
  const [silent,setSilent] = useState(false);
  useEffect(()=>()=> {
    timers.current.forEach(clearTimeout);
    engine.current?.dispose();
  },[]);
  const sequence = useRef(0);
  function strike(i){
    sequence.current = i===sequence.current ? sequence.current+1 : Number(i===0);
    if(sequence.current===4){
      reactTo({line:"music",win:true});
      sequence.current=0;
    }
    select(i);
    const piano = engine.current ??= createPianoEngine();
    const note = [60,64,67,72][i];
    clearTimeout(timers.current[i]);
    piano.noteOn(note).catch(()=>setSilent(true));
    timers.current[i]=setTimeout(()=>piano.noteOff(note),850);
  }
  return <div className="show-stage">
    <div className="show-arch"><img key={index} alt={stageScenes[index].title} src={base+stageScenes[index].image}/></div>
    <div className="show-keys">{stageScenes.map((p,i)=>
      <button key={p.title} aria-label={["Dó","Mi","Sol","Dó agudo"][i]+" — "+p.title} aria-pressed={i===index} onClick={()=>strike(i)}>{["Dó","Mi","Sol","Dó"][i]}</button>)}</div>
    <small>{silent?"Escolha uma tecla para mudar a cena":"Desafio musical · toque Dó, Mi, Sol e Dó, da esquerda para a direita"}</small>
  </div>;
}

function Puzzle({index,select,reactTo}) {
  const [turns,setTurns]=useState([0,1,0,0,3,0]);
  const {wide,image,title}=scenes[index];
  const cols=wide?3:2;
  const solved=turns.every(t=>t%4===0);
  useEffect(()=>{
    if(solved) reactTo({line:"puzzle",win:true});
  },[solved,reactTo]);
  return <div className="show-puzzle">
    <div className="show-grid" data-portrait={!wide} aria-label={title}>{turns.map((t,i)=>
      <button key={i} aria-label={'Girar peça '+(i+1)+', '+(t%4*90)+' graus'} onClick={()=>setTurns(turns.map((v,j)=>i===j?v+1:v))}>
        <span style={{transform:'rotate('+t*90+'deg)'}}>
          <img alt="" src={base+image} style={{width:cols*100+'%',height:600/cols+'%',left:-(i%cols)*100+'%',top:-Math.floor(i/cols)*100+'%'}}/>
        </span>
      </button>)}</div>
    <small role="status">{solved?'Você montou a cena!':'Toque nas peças para girar e montar a cena.'}</small>
    <button className="show-next" onClick={()=>{select((index+1)%scenes.length);setTurns([3,0,1,0,0,2]);}}>Outra cena ({index+1}/{scenes.length}) ↻</button>
  </div>;
}

function Cards({index,select,reactTo}){
  const start=useRef(null);
  const [dx,move]=useState(0);
  const seen = useRef(new Set([index]));
  function advance(direction=1){
    const next=(index+direction+scenes.length)%scenes.length;
    seen.current.add(next);
    if(seen.current.size===scenes.length){
      reactTo({line:"deck",win:true});
      seen.current=new Set([next]);
    } else if(seen.current.size===3) reactTo({line:"cards"});
    select(next);
  }
  return <div className="show-deck">
    <button className="show-pile" aria-label={"Virar carta — "+scenes[index].title} data-portrait={!scenes[index].wide} onPointerDown={e=>{
      start.current=e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    }} onPointerMove={e=>{if(start.current!==null)move(e.clientX-start.current)}}
    onPointerCancel={()=>{move(0);start.current=null}}
    onPointerUp={e=>{
      if(start.current!==null)advance(e.clientX-start.current>35?-1:1);
      start.current=null;move(0);
    }} onClick={e=>{if(!e.detail)advance()}}>
      {scenes.map((p,i)=>{
        const layer=(i-index+scenes.length)%scenes.length;
        if (layer>=4) return null;
        return <span className="show-card" key={p.image} style={{zIndex:4-layer,transform:layer?'rotate('+(layer*5)+'deg) translateY(-3%)':'translateX('+dx+'px) rotate('+(-6+dx/14)+'deg)'}}>
          <img draggable="false" alt={p.title} src={base+p.image}/>
        </span>
      })}
    </button>
    <small>Arraste ou toque para virar · {index+1}/{scenes.length}</small>
  </div>
}

export default function Covers({children,reactTo}){
  const initial=new URLSearchParams(location.search).get("capa");
  const [mode,setMode]=useState(Object.hasOwn(options,initial)?initial:"cartas");
  const [index,select]=useState(mode==="mosaico"?1:0);
  const Scene={palco:Stage,mosaico:Puzzle,cartas:Cards}[mode];
  function change(key){
    if (mode===key) return;
    reactTo({line:key});
    setMode(key);
    select(key==="mosaico"?1:0);
    const url=new URL(location.href);
    url.hash="";
    url.searchParams.set("capa",key);
    history.replaceState(null,"",url);
  }
  return <div id="inicio" className={"al-front show-"+mode}>
    <header className="album-header">
      <a className="brand-mark" href="#inicio" aria-label="Artur Pereira · Início">ap.</a>
      <div className="show-modes" role="group" aria-label="Capa do álbum">
        {Object.entries(options).map(([key,label])=><button key={key} onClick={()=>change(key)} aria-pressed={mode===key}>{label}</button>)}
      </div>
    </header>
    <section id="sobre">
      {children}
      <div className="show-art">
        <Scene reactTo={reactTo} index={index} select={select}/>

      </div>
    </section>
  </div>;
}


