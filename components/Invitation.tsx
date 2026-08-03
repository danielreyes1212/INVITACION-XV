"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock3, Gift, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import Countdown from "./Countdown";
import MusicButton from "./MusicButton";
import { event } from "@/data/event";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.75, ease: "easeOut" },
};

const palette = [
  { name: "Snow White", hex: "#f4f2ed" },
  { name: "Husky Blue", hex: "#b9d0df" },
  { name: "Fuchsia Flame", hex: "#b0004f" },
  { name: "Green Olive", hex: "#929154" },
  { name: "Deep Navy", hex: "#08294a" },
];

export default function Invitation() {
  const [open, setOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <main className="site-shell">
      <MusicButton source={event.musicFile} />

      <AnimatePresence>
        {!open && (
          <motion.section className="welcome" exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.55 }}>
            <div className="welcome-frame">
              <img className="welcome-lemon" src="/images/lemon.svg" alt="" />
              <img className="welcome-leaves" src="/images/leaves.svg" alt="" />
              <p className="eyebrow">ESTÁS INVITADO A CELEBRAR</p>
              <h1 className="welcome-name">{event.name}</h1>
              <p className="script welcome-script">Turns XV</p>
              <p className="welcome-date">16 · 08 · 2026</p>
              <button className="button button-primary" onClick={() => setOpen(true)}>ABRIR INVITACIÓN</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {open && (
        <div className="invitation-page">
          <section className="hero striped-section">
            <img className="decor lemon-top" src="/images/lemon.svg" alt="" />
            <img className="decor cocktail-top" src="/images/cocktail.svg" alt="" />
            <img className="decor leaf-left" src="/images/leaves.svg" alt="" />
            <img className="decor leaf-right" src="/images/leaves.svg" alt="" />

            <motion.div {...reveal} className="hero-inner">
              <h1 className="hero-name">{event.name}</h1>
              <div className="portrait-frame">
                <Image src="/images/ivanna.svg" alt="Foto de Ivanna" width={620} height={760} priority className="portrait" />
              </div>
              <p className="script hero-script">Turns XV</p>
              <div className="flourish-line">♡</div>
              <p className="event-big">2:30 PM</p>
              <p className="event-big">16 AGOSTO</p>
              <p className="script venue-script">Palmeiras</p>
              <p className="venue-copy">salón y jardín de eventos.</p>
            </motion.div>
          </section>

          <section className="countdown-section navy-section">
            <motion.div {...reveal}>
              <p className="eyebrow">FALTAN PARA MI GRAN DÍA</p>
              <h2>Cuenta regresiva</h2>
              <Countdown target={event.dateISO} />
            </motion.div>
          </section>

          <section className="details striped-section">
            <motion.div {...reveal} className="section-heading">
              <p className="eyebrow">ACOMPÁÑAME A CELEBRAR</p>
              <h2>Mi gran día</h2>
            </motion.div>
            <div className="details-grid">
              <motion.article {...reveal} className="detail-card"><CalendarDays /><span>FECHA</span><strong>{event.dateLabel}</strong></motion.article>
              <motion.article {...reveal} className="detail-card"><Clock3 /><span>HORA</span><strong>{event.timeLabel}</strong></motion.article>
              <motion.article {...reveal} className="detail-card"><MapPin /><span>LUGAR</span><strong>{event.venue}</strong><small>{event.venueDescription}</small></motion.article>
            </div>
          </section>

          <section className="location-section striped-section">
            <motion.div {...reveal}>
              <a className="pill-title" href={event.mapsUrl} target="_blank" rel="noreferrer">VER UBICACIÓN</a>
              <div className="polaroid-stage">
                <figure className="polaroid polaroid-one"><Image src="/images/ivanna.svg" alt="Ivanna" width={500} height={620} /><figcaption>Ivanna</figcaption></figure>
                <figure className="polaroid polaroid-two"><Image src="/images/ivanna.svg" alt="Ivanna" width={500} height={620} /><figcaption>XV</figcaption></figure>
              </div>
              <div className="swash">〰</div>
            </motion.div>
          </section>

          <section className="dress-section striped-section">
            <motion.div {...reveal}>
              <div className="pill-title static-pill">CÓDIGO DE VESTIMENTA</div>
              <p className="script dress-script">Dolce<br/>Vita</p>
              <p className="dress-copy">EL COLOR AMARILLO ES<br/>EXCLUSIVO DE LA CUMPLEAÑERA</p>
              <div className="palette-grid">
                {palette.map((color) => (
                  <article className="pantone-card" key={color.name}>
                    <div className="pantone-color" style={{ background: color.hex }} />
                    <strong>PANTONE®</strong>
                    <small>{color.name}</small>
                  </article>
                ))}
              </div>
            </motion.div>
          </section>

          <section className="outfits-section striped-section">
            <motion.div {...reveal}>
              <div className="pill-title static-pill narrow-pill">OPCIONES</div>
              <div className="outfit-grid">
                <article className="outfit-card outfit-blue"><span>LOOK 01</span><strong>Azul mediterráneo</strong><p>Vestidos ligeros, camisas blancas y tonos marinos.</p></article>
                <article className="outfit-card outfit-pink"><span>LOOK 02</span><strong>Rosa italiano</strong><p>Rosa suave, blanco, azul y estampados florales.</p></article>
                <article className="outfit-card outfit-green"><span>LOOK 03</span><strong>Oliva & cielo</strong><p>Verde oliva, azul claro y telas frescas.</p></article>
              </div>
              <div className="color-dots">{palette.slice(0,4).map(c => <i key={c.name} style={{background:c.hex}} />)}</div>
            </motion.div>
          </section>

          <section className="gift-section striped-section">
            <motion.div {...reveal}>
              <h2>NO OLVIDES TU REGALO</h2>
              <div className="flourish-line long-line">♡</div>
              <div className="gift-title"><Gift size={34}/><span>LLUVIA DE SOBRES</span></div>
              <a className="pill-title whatsapp-pill" href={event.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={24}/> CONFIRMAR ASISTENCIA VÍA WHATSAPP</a>

              <button className={`envelope ${letterOpen ? "open" : ""}`} onClick={() => setLetterOpen(!letterOpen)} aria-label="Abrir carta">
                <div className="letter">
                  <span>♡</span>
                  <h3>Gracias por ser parte de este momento tan especial.</h3>
                  <p>Hoy celebro una nueva etapa de mi vida y me llena de felicidad compartirla con las personas que más quiero.</p>
                  <p>Tu presencia es el mejor regalo que podría recibir.</p>
                  <p className="script signature">Con cariño,<br/>{event.name}</p>
                </div>
                <div className="envelope-back" />
                <div className="envelope-flap" />
                <div className="seal">🎀</div>
              </button>
              <p className="tap-hint">Toca el sobre para abrir la carta</p>
            </motion.div>
          </section>

          <footer className="footer navy-section">
            <p className="script footer-script">Te espero para celebrar juntos</p>
            <p>CON MUCHO CARIÑO · {event.name.toUpperCase()}</p>
          </footer>
        </div>
      )}
    </main>
  );
}
