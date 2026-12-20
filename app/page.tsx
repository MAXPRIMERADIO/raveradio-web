"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, Radio, Headphones, ExternalLink, Instagram, Facebook, Menu } from "lucide-react";

const showUrl = "https://www.house-mixes.com/zonarave/radioshow-recordando-el-techno-all-classic-tracks-21-10-26-raveradio";
const defaultStreamUrl = "http://uk21freenew.listen2myradio.com:29150/";

export default function Home() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(75);
  const streamUrl = process.env.NEXT_PUBLIC_STREAM_URL || defaultStreamUrl;

  async function togglePlay() {
    if (!audio.current || !streamUrl) return;
    if (playing) { audio.current.pause(); setPlaying(false); }
    else {
      audio.current.src = streamUrl;
      try { await audio.current.play(); setPlaying(true); }
      catch { setPlaying(false); alert("No se pudo iniciar el streaming. Verifica la URL de transmisión."); }
    }
  }

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">R</span> RAVE<span>RADIO</span></a>
        <div className="navlinks"><a href="#radio">EN VIVO</a><a href="#programas">PROGRAMAS</a><a href="#nosotros">NOSOTROS</a></div>
        <a className="listen-pill" href="#radio"><Radio size={16}/> ESCUCHAR</a>
      </nav>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content wrap">
          <p className="eyebrow"><span className="live-dot"/> RADIO ONLINE · 24/7</p>
          <h1>LA MÚSICA<br/><em>VIVE CONTIGO.</em></h1>
          <p className="hero-copy">Los sonidos que marcaron generaciones.<br/>Trance clásico, techno, alternativos y baladas.</p>
          <a className="primary-btn" href="#radio"><Play size={17} fill="currentColor"/> SINTONIZA RAVERADIO</a>
        </div>
        <div className="hero-stamp">EST. RAVE<br/><b>RADIO</b><br/>MUSIC NEVER ENDS</div>
      </section>

      <section id="radio" className="radio-section wrap">
        <div className="section-head"><div><p className="eyebrow">TU FRECUENCIA FAVORITA</p><h2>EN <em>DIRECTO</em></h2></div><span className="status"><span className="live-dot"/> {streamUrl ? "SEÑAL CONFIGURADA" : "STREAM PENDIENTE"}</span></div>
        <div className="player">
          <div className="player-art"><div className="equalizer"><i/><i/><i/><i/><i/><i/><i/></div><Headphones size={48}/><span>RAVE<br/>RADIO</span></div>
          <div className="player-info">
            <p className="eyebrow">ESTÁS ESCUCHANDO</p><h3>RaveRadio Online</h3><p className="muted">Trance · Techno · Classics · Love</p>
            <div className="player-controls">
              <button className="play-btn" onClick={togglePlay} aria-label={playing ? "Pausar" : "Reproducir"}><>{playing ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}</></button>
              <div className="volume"><Volume2 size={18}/><input aria-label="Volumen" type="range" min="0" max="100" value={volume} onChange={e => {const v=Number(e.target.value);setVolume(v);if(audio.current)audio.current.volume=v/100;}}/></div>
            </div>
            {!streamUrl && <p className="notice">La dirección del servidor está configurada. Si no reproduce, puede requerir una ruta de audio o conexión HTTPS habilitada por el proveedor.</p>}
            <audio ref={audio} onLoadedMetadata={() => { if (audio.current) audio.current.volume = volume / 100; }} onError={() => setPlaying(false)} onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} />
          </div>
        </div>
      </section>

      <section id="programas" className="shows-section">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">SELECCIÓN RAVERADIO</p><h2>SONIDOS QUE <em>DEJAN HUELLA</em></h2></div></div>
          <div className="show-grid">
            <article className="show-card featured"><div className="show-number">01 / SESSION</div><div><p className="eyebrow">TECHNO · CLASSICS</p><h3>Recordando<br/>el Techno</h3><p className="muted">All Classic Tracks — una sesión para volver a vivir la época dorada.</p><a className="text-link" href={showUrl} target="_blank" rel="noreferrer">ESCUCHAR EN HOUSE-MIXES <ExternalLink size={15}/></a></div></article>
            <article className="show-card love"><div className="show-number">02 / RADIO SHOW</div><div><p className="eyebrow">ROMÁNTICOS</p><h3>RaveLoves</h3><p className="muted">Baladas y canciones para acompañar tus mejores momentos.</p><span className="coming">MÁS SESIONES PRÓXIMAMENTE</span></div></article>
            <article className="show-card trance"><div className="show-number">03 / SPECIAL</div><div><p className="eyebrow">TRANCE CLÁSICO</p><h3>StudioTrance</h3><p className="muted">La energía y la nostalgia de los himnos que nunca pasan de moda.</p><span className="coming">MÁS SESIONES PRÓXIMAMENTE</span></div></article>
          </div>
        </div>
      </section>

      <section id="nosotros" className="about wrap">
        <p className="eyebrow">SOMOS RAVERADIO</p><h2>MÁS QUE UNA RADIO.<br/><em>UNA FORMA DE SENTIR.</em></h2>
        <p className="about-copy">Un espacio para compartir música, recuerdos y emociones. Desde el trance clásico hasta las baladas que permanecen en el tiempo.</p>
      </section>

      <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">R</span> RAVE<span>RADIO</span></a><p>LA MÚSICA VIVE CONTIGO. © {new Date().getFullYear()}</p><div className="socials"><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook/></a><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a></div></div></footer>
    </main>
  );
}
