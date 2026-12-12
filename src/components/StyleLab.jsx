import { useState, useLayoutEffect } from 'react';
import './StyleLab.css';

export const covers = ['mare','disco','album'];
const styles = [
  ['mare','Maré','Toque nas ondas e role para mergulhar nos projetos.'],
  ['disco','Disco','Ative o piano e role para tocar as faixas.'],
  ['album','Álbum','Escolha uma capa interativa e explore os projetos.'],
  ['halftone', 'Halftone', 'Contraste gráfico e textura de impressão.'],
  ['blueprint', 'Blueprint', 'O piano como projeto de engenharia.'],
  ['deco', 'Art déco', 'Simetria, metais e ritmo geométrico.'],
];
export default function StyleLab({ onStyleChange }) {
  const [style, setStyle] = useState(() => {
    const value = new URLSearchParams(location.search).get('estilo');
    return styles.some(([id]) => id === value) ? value : 'album';
  });
  const [replay, setReplay] = useState(0);
  useLayoutEffect(() => {
    document.documentElement.dataset.style = style;
    onStyleChange?.(style);
    const url = new URL(location.href);
    url.searchParams.set('estilo', style);
    history.replaceState(null, '', url);
    const sync = () => {
      const id = new URLSearchParams(location.search).get('estilo');
      if (styles.some(([key]) => key === id)) setStyle(id);
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [style]);
  useLayoutEffect(() => {
    document.documentElement.dataset.replay = String(replay);
    const hero = document.querySelector('.new-cover, .piano-hero, .ht-cover, .bp-hero, .dc-opening');
    hero?.classList.remove('lab-enter');
    const frame = requestAnimationFrame(() => hero?.classList.add('lab-enter'));
    return () => cancelAnimationFrame(frame);
  }, [style, replay]);
  return <aside className="style-lab" aria-label="Comparar propostas visuais">
    <div className="lab-heading"><span>Estudos de estilo <small> / Artur Pereira</small></span><button hidden={covers.includes(style)} onClick={() => { setReplay(n => n + 1); window.scrollTo({top: 0, behavior: 'instant'}); }}>Rever animação ↻</button></div>
    <div className="lab-tabs" role="group" aria-label="Estilos disponíveis">{styles.map(([id, label]) => <button key={id} aria-pressed={style === id} onClick={() => setStyle(id)}>{label}</button>)}</div>
    <div className="lab-caption"><span>{styles.find(([id]) => id === style)[2]}</span></div>
  </aside>;
}

const ascii = `                         __________________________
                    .-::::::::::::::::::::::::::::/|
                .-'::::::::::::::::::::::::::::::/ |
             .-'::::::::::::::::::::::::::::::::/  |
           /:::::::::::::::::::::::::::::::::::/   |
          /:::::::::::::::::::::::::::::::::::/    |
         /:::::::::::::::::::::::::::::::::::/     |
        /___________________________________/      |
        |                                   |     /
        |          A R T U R  P E R E I R A  |    /
        |___________________________________|   /
       /| |#| |#| | |#| |#| |#| | |#| |#| | |  /
      /_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_/
       |___________________________________| /
         ||                              ||
         ||               / / /          ||
         ||                              ||`;

export function PianoStudy() {
  return <div className="piano-study" aria-hidden="true">
    <pre className="ascii-piano">{ascii}</pre>
    <svg className="drawn-piano" viewBox="0 0 900 400" fill="none">
      <defs><pattern id="piano-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="currentColor"/></pattern></defs>
      <g className="study-rays">{Array.from({length:17},(_,i)=><path key={i} d={`M450 390 L${50+i*50} 0`}/>)}</g>
      <g className="study-body">
        <path className="piano-lid" d="M180 215 310 60 Q335 32 400 45 L690 100 Q778 132 714 190 L618 264Z"/>
        <path d="M180 215 618 264 714 190 714 229 618 304 180 255Z"/>
        <path d="M180 255 618 304 618 332 180 283Z"/>
        <path d="M197 285 211 287 211 370 199 370ZM593 330 607 332 607 390 595 390ZM691 247 702 238 702 324 691 329Z"/>
        <path d="M340 220 400 65M420 229 471 78M500 239 543 90M580 249 615 103M226 161 684 212M263 116 729 168" className="study-grid"/>
        <path d="M180 255 618 304 656 275 220 227Z" className="study-keybed"/>
        {Array.from({length:29},(_,i)=><path key={i} d={`M${185+i*15} ${255+i*1.68} l39 -28`}/>)}
        <path d="M426 327 441 329 430 345 416 343M450 330 465 332 454 348 440 346M474 333 489 335 478 351 464 349"/>
      </g>
      <g className="study-dimensions"><path d="M160 70H100V283H160M200 377V395H610V350M750 100H800V228H750"/><text x="80" y="190" transform="rotate(-90 80 190)">Estrutura / piano</text><text x="350" y="388">Pesquisa, dados &amp; IA</text><circle cx="310" cy="60" r="6"/><circle cx="714" cy="190" r="6"/></g>
    </svg>
  </div>;
}



