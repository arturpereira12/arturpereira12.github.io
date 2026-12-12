export default function Portrait({language,pose,flamengo}) {
  const seated=pose==="piano";
  const happy=pose==="party";
  const shirt=flamengo?"url(#fla-stripes)":["#ffe33c","#009ee3","#fffaf2"][language];
  const trim=flamengo?"#181722":["#18724e","#fff","#be3d48"][language];
  const skin="#f3ba9b", hair="#291d23";
  return <svg width="100%" viewBox="0 -11 96 124" aria-hidden="true" stroke={hair} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    {flamengo && <defs>
      <pattern id="fla-stripes" width="8" height="12" patternUnits="userSpaceOnUse">
        <rect width="8" height="12" fill="#ed1835" stroke="none"/>
        <rect width="8" height="6" fill="#12121a" stroke="none"/>
      </pattern>
    </defs>}
    <g transform="translate(8.64 0) scale(.82 1)">
    <ellipse cx="48" cy="106" rx="31" ry="4" fill="#34102940" stroke="none"/>
    {seated ? <g fill="#75434a">
      <path d="M13 86H50V93H13ZM16 93V105M47 93V105"/>
      <path fill="#455078" d="M28 78H64V101H52V90H30Z"/>
    </g> : <g fill="#414665">
      <path d="M31 80H65L62 101H51L48 88 45 101H34Z"/>
      <path fill="#fffaf2" d="M32 98H45V105H26Q24 100 32 98ZM51 98H64Q73 100 70 105H51Z"/>
    </g>}
    <path fill={shirt} d="M37 56 24 63 18 76 29 81 32 76 30 87Q48 90 66 87L64 76 67 81 78 76 72 63 59 56Z"/>
    <path d="M37 60Q48 76 59 60M22 73 29 76M74 73 67 76" stroke={trim} strokeWidth="4" fill="none"/>
    {!flamengo && language===0 && <path d="M37 63 48 70 59 63" fill="none" stroke="#274571" strokeWidth="1.6"/>}
    {!flamengo && language!==1 && <path d="M55 71h7v6l-3.5 3-3.5-3z" fill={["#25649b","#168152","#263864"][language]} stroke={trim} strokeWidth="1"/>}
    {!flamengo && language===1 && <g>
      <circle cx="60" cy="74" r="5" fill="#0073bd" stroke="white" strokeWidth="1"/>
      <path d="M58 76.5v-5l4 5v-5" stroke="white" fill="none" strokeWidth="1.2"/>
    </g>}
    <text x="48" y="83" textAnchor="middle" fontSize="13" fontWeight="bold" fill={flamengo?"white":language===0?trim:language===1?"white":"#293454"} stroke="none">10</text>
    <g className="mini-head">
      <path fill={skin} d="M18 30C6 26 8 46 20 46Q23 63 48 63T76 46C88 46 90 26 78 30Q81 6 48 6T18 30Z"/>
      <path fill={hair} d="M18 35Q12 30 15 23Q12 17 19 14Q18 7 27 9Q29 2 36 6Q42 0 49 5Q56 0 62 5Q71 3 72 11Q81 11 79 20Q84 25 78 35L74 28Q72 25 72 20Q65 23 61 17Q57 23 52 18Q45 24 42 18Q35 24 29 19Q24 25 22 22Z"/>
      <path fill="none" stroke="#68483a" strokeWidth="2" d="M22 15q2-6 7-3m3 4q-3-6 4-7m8 4q-1-6 5-5m4 7q6 2 5-6m6 0q5 0 4 5"/>
      <g transform="rotate(-6 48 16)">
        <path fill="#a92438" d="M74 13Q102 13 103 20Q101 25 74 21Z"/>
        <path fill="#d93645" d="M14 19Q14 -6 47 -6Q79 -6 81 18L62 17Q48 -2 35 17Z"/>
        <path fill="none" stroke="#912437" strokeWidth="1.6" d="M48 -6Q68 -2 70 16M48 -6Q28 -2 26 17"/>
        <rect x="34" y="14" width="29" height="6" rx="2" fill="#f8ddba"/>
        <path strokeDasharray="1 4" d="M40 17H55"/>
        <path d="M44 -7H51" strokeWidth="4"/>
      </g>
      <path d="M26 29Q31 26 37 28M59 28Q66 26 70 29" fill="none"/>
      <path d="M18 33 23 35M43 36Q48 32 53 36M73 35 78 33" fill="none" strokeWidth="3"/>
      {[22,52].map(x=><g key={x} transform={'translate('+x+' 32)'}>
        <rect width="22" height="15" rx="4.5" fill="#d7ddff55" strokeWidth="2.5"/>
        {happy?<path d="M7 9q4-7 8 0" fill="none"/>:<ellipse cx="11" cy="8" rx="2" ry="3.3" fill={hair} stroke="none"/>}
        <path d="M4 4h3" stroke="white" strokeWidth="1.7"/>
      </g>)}
      <path fill="#4a302b" stroke="none" d="M34 54Q37 49 46 48L48 49 50 48Q59 49 62 54Q48 50 34 54Z"/>
      <path d={happy?"M39 54H57Q48 65 39 54Z":"M42 55Q48 59 54 55"} strokeWidth="1.6" fill={happy?"white":"none"}/>
    </g>
    {seated && <g>
      <path fill="#502e43" d="M39 75H94V92H39ZM43 92V105M90 92V105"/>
      <path fill="#fff5dc" d="M39 75H94V86H39Z"/>
      {[45,52,66,73,80,91].map(x=><path key={x} d={'M'+x+' 75v6'} strokeWidth="4"/>)}
    </g>}
    {[0,1].map(i=><g key={i} transform={i&&!seated?"translate(96 0) scale(-1 1)":undefined}>
      <path className={'mini-arm arm-'+i} fill={skin} d={seated?(i?"M70 67Q84 63 84 78Q79 83 76 76L68 75Z":"M24 70Q40 74 48 70Q60 68 56 79Q39 87 22 79Z"):happy?"M25 69 16 54Q15 44 7 49Q1 54 10 61L18 76Z":"M20 76Q12 91 23 90L29 80Z"}/>
    </g>)}
    </g>
  </svg>;
}
