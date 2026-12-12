const base = import.meta.env.BASE_URL;

function Resume({ english = false }) {
  return <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
    <path fill="currentColor" d="M8 3h19l10 10v28H8z"/>
    <path d="M27 3v10h10" fill="#c58a99"/>
    <text x="12" y="21" fontWeight="bold" fontSize="12" fill="#40223c">CV</text>
    <path d="M13 26h18M13 31h9M13 36h6" stroke="#40223c" strokeWidth="1.7"/>
    <g transform="translate(22 29) rotate(-6 11 7)">
      <rect x="-1" y="-1" width="25" height="17" rx="2" fill="#fffbf2" stroke="#40223c"/>
      {english ? <>
        <rect width="23" height="15" fill="#fff"/>
        {Array.from({length:7},(_,i)=><rect key={i} y={i*30/13} width="23" height={15/13} fill="#b52740"/>)}
        <rect width="10" height="8" fill="#25396a"/>
        {[2,5,8].map(x=>[2,4,6].map(y=><circle key={y} cx={x} cy={y} r=".62" fill="white"/>))}
      </> : <>
        <rect width="23" height="15" fill="#008451"/>
        <path d="M1 7.5 11.5 1 22 7.5 11.5 14Z" fill="#ffdc42"/>
        <circle cx="11.5" cy="7.5" r="4" fill="#173b83"/>
        <path d="M8 6.5q4 0 7 2.5" fill="none" stroke="white" strokeWidth=".85"/>
      </>}
    </g>
  </svg>;
}

function PianoTop() {
  return <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
    <path className="al-up" d="M24 16V3m-7 7 7-7 7 7" stroke="#f0b8b6" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="2" y="19" width="44" height="26" rx="4" fill="currentColor"/>
    <path d="M3 23H45" stroke="#c58a99" strokeWidth="2"/>
    {[9,15,21,27,33,39].map(x=><path key={x} d={'M'+x+' 24v21'} stroke="#40223c"/>)}
    {[9,15,27,33,39].map(x=><rect key={x} x={x-2} y="24" width="4" height="12" rx=".8" fill="#40223c"/>)}
  </svg>;
}

export default function AlbumLinks(){
  return <nav className="al-links" aria-label="Redes, currículos e início">
    {["LinkedIn","GitHub"].map(name=>
      <a key={name} href={"https://"+name.toLowerCase()+".com/"+(name==="LinkedIn"?"in/":"")+"arturpereira12"} aria-label={name} title={name}>
        <span aria-hidden="true" style={{maskImage:"url("+base+name.toLowerCase()+".svg)"}}/>
      </a>)}
    <a href={base+"Artur-Pereira-CV-PTBR.pdf"} download aria-label="Baixar currículo em português" title="Currículo em português"><Resume/></a>
    <a href={base+"Artur-Pereira-CV-EN.pdf"} download aria-label="Baixar currículo em inglês" title="Currículo em inglês"><Resume english/></a>
    <a href="#inicio" aria-label="Voltar ao começo" title="Voltar ao começo"><PianoTop/></a>
  </nav>;
}
