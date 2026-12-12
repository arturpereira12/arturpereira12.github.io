import { useEffect, useRef, useState } from 'react';
import { SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { projects, experiences } from '../data';
import { awards } from './Awards';
import { createPianoEngine } from '../components/pianoAudio';
import './Disco.css';

const base = import.meta.env.BASE_URL;
const tracks = [
  ['inicio', 'Artur Pereira'],
  ...projects.map((p, i) => [i ? 'faixa-' + i : 'projetos', p.title]),
  ['trajetoria', 'Experiência'], ['sobre', 'Formação'],
  ['conquistas', 'Conquistas'], ['contato', 'Contato']
];
const piano = [60, 64, 67, 71, 74, 72, 69, 65, 62, 67, 64, 60];
const number = i => String(i+1).padStart(2, '0');

export default function Disco() {
  const [current, setCurrent] = useState(0);
  const [sound, setSound] = useState(false);
  const [error, setError] = useState(false);
  const root = useRef(null);
  const engine = useRef(null);
  const timers = useRef(new Map());

  function play(index) {
    const audio = engine.current ??= createPianoEngine();
    const note = piano[index % piano.length];
    const queue = timers.current;
    if (queue.has(note)) return;
    audio.noteOn(note).catch(() => {
      setError(true);
      setSound(false);
    });
    queue.set(note, setTimeout(() => {
      audio.noteOff(note);
      queue.delete(note);
    }, 650));
  }

  useEffect(() => {
    const queue = timers.current;
    return () => {
      queue.forEach(clearTimeout);
      queue.clear();
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    const container = root.current;
    const sections = Array.from(container.querySelectorAll('[data-track]'));
    let frame, lastBeat, lastTime = 0;
    const refresh = () => {
      frame = null;
      const bounds = container.getBoundingClientRect();
      const distance = Math.max(0, -bounds.top);
      container.style.setProperty('--toolbar', Math.max(0, bounds.top) + 'px');
      const progress = Math.min(1, distance / Math.max(1, bounds.height - innerHeight));
      const line = innerHeight * (innerWidth <= 760 ? .6 : .45);
      const index = sections.reduce((last, el, i) => el.getBoundingClientRect().top < line ? i : last, 0);
      setCurrent(index);
      container.style.setProperty('--turn', distance * .21 + 'deg');
      container.style.setProperty('--arm', (progress * 20) + 'deg');
      container.style.setProperty('--played', progress * 100 + '%');
      const beat = Math.floor(distance / 105);
      const now = performance.now();
      if (sound && beat !== lastBeat && lastBeat !== undefined && now-lastTime > 115) {
        play(beat);
        lastTime = now;
      }
      lastBeat = beat;
    };
    const schedule = () => { frame ??= requestAnimationFrame(refresh); };
    refresh();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sound]);

  function toggleSound() {
    setError(false);
    if (sound) engine.current?.stopAll();
    else play(current);
    setSound(!sound);
  }
  const shift = offset => '#' + tracks[(current + offset + tracks.length) % tracks.length][0];

  return <main id="main" className="lp-site" ref={root}>
    <aside className="lp-player" aria-label="Toca-discos">
      <div className="lp-deck" aria-hidden="true">
        <div className="lp-record"><span>ap.<small>{number(current)}</small></span></div>
        <svg viewBox="0 0 100 100">
          <g className="lp-arm">
            <circle cx="93" cy="10" r="6" fill="#211622"/>
            <circle cx="93" cy="10" r="4" fill="#cabcc5"/>
            <path d="M93 4V44L78 58" stroke="#211622" strokeWidth="3.6" fill="none"/>
            <path d="M93 4V44L78 58" stroke="#fff4dc" strokeWidth="2" fill="none"/>
            <path d="M82 54L75 61" stroke="#ff693b" strokeWidth="5"/>
          </g>
        </svg>
      </div>
      <div className="lp-console">
        <strong>{number(current)}  /  {tracks[current][1]}</strong>
        <div className="lp-progress" aria-hidden="true"/>
        <div className="lp-controls">
          <a aria-label="Faixa anterior" href={shift(-1)}><SkipBack size={18}/></a>
          <button type="button" onClick={toggleSound} aria-pressed={sound}>
            {sound ? <Volume2 size={18}/> : <VolumeX size={18}/>}
            {error ? 'Tentar de novo' : sound ? 'Silenciar' : 'Ativar piano'}
          </button>
          <a aria-label="Próxima faixa" href={shift(1)}><SkipForward size={18}/></a>
        </div>
      </div>
    </aside>
    <div className="lp-sleeve">
      <section data-track id="inicio">
        <h1>Artur<br/>Pereira</h1>
        <p>De João Pessoa, estudo Computação na UFPB e pesquiso visão computacional no <a href="https://aria.ci.ufpb.br/">ARIA</a>.</p>
        <nav aria-label="Faixas do disco">
          {tracks.slice(1).map(([id,title],i) => <a key={id} href={'#'+id}>
            <small>{number(i+1)}</small>{title}<i/>
          </a>)}
        </nav>
      </section>
      {projects.map((p,i) => <section data-track key={p.title} id={tracks[i+1][0]}>
        <small>{p.category}</small>
        <h2>{p.title}</h2>
        {p.image && <img className="lp-art" src={base+p.image} loading="lazy" alt={'Prévia de '+p.title}/>}
        <p>{p.description}</p>
        <small>{p.tags.join(' · ')}</small>
        <p>{p.note}</p>
        {p.github && <a href={p.github} target="_blank" rel="noreferrer">Abrir projeto ↗</a>}
      </section>)}
      <section data-track id="trajetoria">
        <h2>Experiência</h2>
        {experiences.map((e,i) => <details key={e.company} open={i === 0}>
          <summary><small>{e.period}</small>{e.company}</summary>
          <b>{e.role}</b><p>{e.description}</p>
          <small>{e.tags.join(' · ')}</small>
        </details>)}
      </section>
      <section data-track id="sobre">
        <h2>Formação</h2>
        <p>Estudo Ciência da Computação na Universidade Federal da Paraíba desde junho de 2024, com conclusão prevista para dezembro de 2027.</p>
        <small>UFPB · Média 8,98/10</small>
        <p>De fevereiro a julho de 2027, vou estudar Data Science como estudante visitante na Università degli Studi di Napoli Federico II, em Nápoles.</p>
        <a href={base+'Artur-Pereira-CV-PTBR.pdf'} download>Currículo em português</a>{' · '}
        <a href={base+'Artur-Pereira-CV-EN.pdf'} download>English CV</a>
      </section>
      <section data-track id="conquistas">
        <h2>Conquistas</h2>
        {awards.map(a => <article key={a.title}>
          <small>{a.date} · {a.source}</small><h3>{a.title}</h3><p>{a.description}</p>
        </article>)}
      </section>
      <section data-track id="contato">
        <h2>Contato</h2>
        <p><a href="mailto:arturguedespereira@gmail.com">arturguedespereira@gmail.com</a></p>
        <p><a href="https://linkedin.com/in/arturpereira12">LinkedIn</a> · <a href="https://github.com/arturpereira12">GitHub</a></p>
        <a href="#inicio">Voltar à primeira faixa ↑</a>
      </section>
    </div>
  </main>;
}

