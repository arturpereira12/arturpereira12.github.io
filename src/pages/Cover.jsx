import { useEffect, useRef, useState } from "react";
import { createPianoEngine } from "../components/pianoAudio";
import "./Cover.css";

const chords = [[60,64,67,71], [57,60,64,67], [53,57,60,64], [55,59,62,69]];
function Waves({phase}) {
  const height = (j,i) => 102+i*7+Math.sin(j/13+i*.14+phase*2)*32+Math.cos(j/8-i*.08)*12;
  const boat = 31+phase*5;
  return <svg viewBox="0 0 1000 230" preserveAspectRatio="none" aria-hidden="true">

    <g transform={`translate(${boat*7} ${height(boat,0)-21})`} fill="#133ea8"><path d="M-38 12H40L23 29H-21ZM0 5V-51L-31 5ZM6 5V-37L30 5Z"/></g>
    {Array.from({length:23}, (_,i) => {
      const points = Array.from({length:151}, (_,j) => {
        const y = height(j,i);
        return (j*7)+","+y;
      });
      return <polygon key={i} points={points.join(" ")+" 1050,300 0,300"} fill="#133ea8" stroke="#aff3ed" strokeWidth="2"/>;
    })}
  </svg>;
}

export default function Cover({children}) {
  const [step,setStep] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [failed,setFailed] = useState(false);
  const player = useRef();
  const timers = useRef([]);
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    player.current?.dispose();
  }, []);

  function interact() {

    const audio = player.current ??= createPianoEngine();
    timers.current.forEach(clearTimeout);
    timers.current = [];
    audio.stopAll();

    setPlaying(true);
    setStep((step+1)%chords.length);
    const later = (fn,ms) => timers.current.push(setTimeout(fn,ms));
    chords[step].forEach(note => {
      audio.noteOn(note).catch(() => setFailed(true));
      later(() => audio.noteOff(note), 950);
    });
    later(() => setPlaying(false), 980);
  }

  return <section className="new-cover" id="inicio">
    {children}
    <div className="cover-stage">
      <div className="cover-copy">
        <h1>Artur Pereira</h1>
        <p>Estudo Ciência da Computação na UFPB e pesquiso visão computacional no <a href="https://aria.ci.ufpb.br/">ARIA</a>.</p>
        <a href="#projetos">Mergulhar nos projetos ↓</a>
      </div>
      <button className="cover-art" onClick={interact} data-playing={playing}>
        <span aria-hidden="true" className="sea-sun" style={{left:(72-step*5)+"%"}}/>
        <Waves phase={step}/>
        <span className="cover-action">{failed ? "Áudio indisponível" : playing ? "♪  Outro acorde" : "♫  Tocar a maré"}</span>
      </button>
    </div>
  </section>;
}

