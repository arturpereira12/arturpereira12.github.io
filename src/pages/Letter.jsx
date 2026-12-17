import { useState } from "react";

const email = "arturguedespereira@gmail.com";

export default function Letter({t}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(t.copied);
    } catch {
      setStatus(t.copyError);
    }
  }
  const draft = "mailto:" + email + "?subject=" + encodeURIComponent(t.subject) + "&body=" + encodeURIComponent(message);
  return (
    <section className="al-post">
      <div className="al-address">
        <h2>{t.write}</h2>
        <a href={"mailto:"+email}>{email}</a>
        <button onClick={copy}>{t.copy}</button>
        <span role="status">{status}</span>
      </div>
      <div className="al-envelope" data-open={open}>
        <button className="al-seal" aria-controls="al-letter" aria-expanded={open} onClick={()=>setOpen(!open)}>
          <span aria-hidden="true">ap.</span>
          {open?t.close:t.open}
        </button>
        <div id="al-letter" hidden={!open}>
          <label htmlFor="al-message">{t.toArtur}</label>
          <textarea id="al-message" value={message} onChange={e=>setMessage(e.target.value)}
            placeholder={t.placeholder} rows={4}/>
          <a href={draft}>{t.mail} ↗</a>
        </div>
      </div>
    </section>
  );
}
