import { useState } from "react";

const email = "arturguedespereira@gmail.com";

export default function Letter() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Endereço copiado");
    } catch {
      setStatus("Selecione o endereço acima para copiar.");
    }
  }
  const draft = "mailto:" + email + "?subject=" + encodeURIComponent("Oi, Artur!") + "&body=" + encodeURIComponent(message);
  return (
    <section className="al-post">
      <div className="al-address">
        <h2>Me escreve?</h2>
        <a href={"mailto:"+email}>{email}</a>
        <button onClick={copy}>Copiar e-mail</button>
        <span role="status">{status}</span>
      </div>
      <div className="al-envelope" data-open={open}>
        <button className="al-seal" aria-controls="al-letter" aria-expanded={open} onClick={()=>setOpen(!open)}>
          <span aria-hidden="true">ap.</span>
          {open?"Fechar carta":"Abrir carta"}
        </button>
        <div id="al-letter" hidden={!open}>
          <label htmlFor="al-message">Para Artur, em João Pessoa</label>
          <textarea id="al-message" value={message} onChange={e=>setMessage(e.target.value)}
            placeholder="Oi, Artur! Queria conversar sobre…" rows={4}/>
          <a href={draft}>Abrir no meu e-mail ↗</a>
        </div>
      </div>
    </section>
  );
}
