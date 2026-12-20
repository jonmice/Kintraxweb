const services = [
  { number: "01", title: "Fisioterapia deportiva", text: "Recuperación física, prevención de lesiones y acompañamiento para volver a moverte con confianza." },
  { number: "02", title: "Rehabilitación traumatológica", text: "Atención de lesiones y alteraciones musculoesqueléticas con objetivos funcionales." },
  { number: "03", title: "Fisioterapia geriátrica", text: "Fuerza, equilibrio, movilidad y autonomía para mantener una vida activa." },
  { number: "04", title: "Ejercicio terapéutico", text: "Movimiento guiado y progresivo, adaptado a tus necesidades y capacidades." },
];

const team = [
  { name: "Lic. Esteban Pillajo", zone: "Sangolquí", area: "Fisioterapia deportiva", photo: "/esteban.jpg.png" },
  { name: "Lic. Jhon Toasa", zone: "Amaguaña", area: "Fisioterapia geriátrica" },
  { name: "Lic. Karen Aucancela", zone: "Quito", area: "Rehabilitación musculoesquelética" },
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="KINTRAX inicio"><span className="brand-mark">K<span>×</span></span><span>KINTRAX</span></a>
        <nav>
          <a href="#servicios">Servicios</a>
          <a href="#equipo">Nuestro equipo</a>
          <a href="#cobertura">Cobertura</a>
          <a className="nav-cta" href="#contacto">Contáctanos <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grid"></div>
        <div className="hero-copy">
          <div className="eyebrow"><span></span> FISIOTERAPIA INTEGRAL · ECUADOR</div>
          <h1>RECUPERA TU<br/><em>MOVIMIENTO.</em><br/>SUPERA TUS LÍMITES.</h1>
          <p>Movimiento, recuperación y bienestar. Acompañamos tu proceso para que vuelvas a hacer lo que te mueve.</p>
          <div className="hero-actions">
            <a className="button button-green" href="#equipo">Encuentra tu fisioterapeuta <span>↗</span></a>
            <a className="text-link" href="#servicios">Conoce nuestros servicios <span>↓</span></a>
          </div>
        </div>
        <div className="hero-stamp"><span>MUÉVETE</span><b>×</b><span>RECUPÉRATE</span><b>×</b><span>SUPÉRATE</span></div>
        <div className="hero-bottom"><span>01 / MOVIMIENTO</span><span>QUITO · VALLE DE LOS CHILLOS</span></div>
      </section>

      <section className="intro section-pad">
        <div className="section-kicker">01 — QUIÉNES SOMOS</div>
        <div><h2>El movimiento<br/>es parte de <span>tu vida.</span></h2><p className="intro-text">En KINTRAX creemos que cada proceso de recuperación es diferente. Por eso conectamos a las personas con profesionales de fisioterapia que acompañan sus objetivos, desde la rehabilitación hasta el rendimiento físico.</p></div>
      </section>

      <section className="services section-pad" id="servicios">
        <div className="section-head"><div><div className="section-kicker">02 — LO QUE HACEMOS</div><h2>Fisioterapia para<br/><span>seguir avanzando.</span></h2></div><p>Atención centrada en la persona, el movimiento y sus objetivos funcionales.</p></div>
        <div className="service-grid">
          {services.map((s) => <article className="service-card" key={s.number}><div className="service-number">{s.number}</div><div><h3>{s.title}</h3><p>{s.text}</p></div><span className="arrow">↗</span></article>)}
        </div>
      </section>

      <section className="team section-pad" id="equipo">
        <div className="section-head"><div><div className="section-kicker">03 — NUESTRO EQUIPO</div><h2>Profesionales cerca<br/><span>de donde estás.</span></h2></div><p>Estamos construyendo una red de fisioterapeutas para acercar la atención a distintos sectores.</p></div>
        <div className="team-grid">
          {team.map((p, i) => <article className="profile-card" key={p.name}><div className="profile-photo">{p.photo ? <img src={p.photo} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : <><span>KT</span><small>PERFIL DE DEMOSTRACIÓN</small></>}<div className="profile-info"><div className="profile-zone">⌖ {p.zone}</div><h3>{p.name}</h3><p>{p.area}</p><span className="profile-note">Perfil de ejemplo · Próximamente</span></div></article>)}
        </div>
        <p className="demo-note">Los perfiles mostrados son ejemplos de diseño; todavía no representan profesionales registrados ni disponibilidad confirmada.</p>
      </section>

      <section className="coverage section-pad" id="cobertura">
        <div className="coverage-copy"><div className="section-kicker">04 — ZONAS DE COBERTURA</div><h2>Tu recuperación,<br/><span>más cerca.</span></h2><p>Estamos preparando una red de atención en Quito y los Valles. La cobertura y modalidad se confirmarán directamente con cada profesional.</p><a className="button button-dark" href="#contacto">Consultar cobertura <span>↗</span></a></div>
        <div className="coverage-list"><div><span>01</span><b>Quito</b><small>Pichincha</small></div><div><span>02</span><b>Sangolquí</b><small>Valle de los Chillos</small></div><div><span>03</span><b>Amaguaña</b><small>Valle de los Chillos</small></div><div className="coverage-more">Nuevos sectores se incorporarán progresivamente <b>+</b></div></div>
      </section>

      <section className="contact section-pad" id="contacto"><div className="section-kicker">05 — HABLEMOS</div><h2>Tu siguiente paso<br/>comienza con <span>movimiento.</span></h2><p>¿Quieres conocer nuestros servicios o formar parte de KINTRAX?</p><a className="button button-green" href="mailto:contacto@kintrax.ec?subject=Consulta%20KINTRAX">Escríbenos <span>↗</span></a><div className="contact-tag">KINTRAX / FISIOTERAPIA INTEGRAL</div></section>

      <footer className="footer"><a className="brand" href="#inicio"><span className="brand-mark">K<span>×</span></span><span>KINTRAX</span></a><p>Movimiento, recuperación y bienestar.</p><small>© {new Date().getFullYear()} KINTRAX. Prototipo en desarrollo.</small></footer>
    </main>
  );
}
