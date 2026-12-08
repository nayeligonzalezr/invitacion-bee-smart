import { useState, useRef, useEffect } from 'react';
import { FiCalendar, FiClock, FiMapPin, FiArrowUpRight, FiSun, FiSunset } from 'react-icons/fi';
import IntroScreen from './components/IntroScreen';
import AttendanceForm from './components/AttendanceForm';
import Bee from './components/Bee';
import { invitationInfo as info } from './config/info';

function Ornament() {
  return <div className="ornament" aria-hidden="true"><i/><span>⬡</span><b>✦</b><span>⬡</span><i/></div>;
}

function Background() {
  return <div className="ambient" aria-hidden="true">
    {Array.from({length: 12}, (_, i) => <span className="ambient-hex" key={i} style={{'--i': i}}/>)}
    <div className="ambient-bee"><Bee/></div><div className="ambient-bee ambient-bee--second"><Bee/></div>
  </div>;
}

function Flight({ variant = '' }) {
  return <div className={`flight ${variant}`} aria-hidden="true">
    <svg viewBox="0 0 130 100" className="flight-trail"><path d="M3 91 C 12 33, 94 98, 75 47 S 20 46, 45 69 S 110 70, 115 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 7"/></svg>
    <div className="flight-mascot"><Bee/></div>
  </div>;
}

function Sparkles() {
  return <div className="sparkles" aria-hidden="true">{Array.from({length: 12}, (_, i) => <span key={i} style={{'--n': i, left: `${8 + (i * 37) % 85}%`, top: `${6 + (i * 23) % 87}%`}}>✦</span>)}</div>;
}

function EventDetails() {
  return <section className="event-details reveal" aria-labelledby="event-title">
    <p className="small-label" lang="en">EVENT DETAILS</p>
    <h2 id="event-title">Detalles del evento</h2>
    <div className="detail-rule" aria-hidden="true">✦</div>
    <p className="detail-heading"><FiCalendar/> DATE | FECHA</p>
    <div className="date-display">{info.dates.map((date, index) => <div className="date-tile" key={date.id}><span>{date.weekday}</span><strong>{date.day}</strong><small lang="en">{date.english}</small>{index === 0 && <span className="date-amp" aria-hidden="true">&amp;</span>}</div>)}</div>
    <p className="month">DICIEMBRE <span>·</span> DECEMBER 2026</p>
    <div className="schedule-card">
      <p className="detail-heading"><FiClock/> TIME | HORARIOS</p>
      <p className="schedule-note">Los mismos nueve horarios para ambos días.</p>
      <div className="schedule-columns">{[{title:'Primer bloque', icon:FiSun, times:info.times.slice(0,5)},{title:'Segundo bloque', icon:FiSunset, times:info.times.slice(5)}].map(group => <div className="schedule-group" key={group.title}><h3><group.icon/>{group.title}</h3><ul>{group.times.map(time => <li key={time.id}>{time.label}</li>)}</ul></div>)}</div>
    </div>
    <div className="venue-card">
      <div className="venue-icon"><FiMapPin/></div>
      <p className="detail-heading">LOCATION | LUGAR</p>
      <h3>{info.venue}</h3><p>{info.address}</p>
      <a className="location-button" href={info.mapUrl} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true"/> Ver ubicación <FiArrowUpRight aria-hidden="true"/></a>
    </div>
  </section>;
}

export default function Invite() {
  const [entered, setEntered] = useState(false);
  const title = useRef(null);
  const paper = useRef(null);
  useEffect(() => {
    if (!entered) return;
    window.scrollTo(0, 0);
    title.current?.focus({preventScroll:true});
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    }), {threshold:0.06});
    const sections = paper.current?.querySelectorAll('.reveal') || [];
    sections.forEach(section => { section.classList.add('reveal-ready'); observer.observe(section); });
    return () => { observer.disconnect(); sections.forEach(section => section.classList.remove('reveal-ready', 'revealed')); };
  }, [entered]);

  return <div className="invitation-app"><Background/>{!entered ? <IntroScreen info={info} onEnter={() => setEntered(true)}/> : <main className="invitation-stage">
    <article ref={paper} className="invitation-paper" aria-label="Invitación a clase demostrativa">
      <div className="paper-frame" aria-hidden="true"/>
      <header className="paper-hero">
        <Sparkles/><Flight variant="flight-left"/><Flight variant="flight-right"/>
        <p className="small-label" lang="en">YOU ARE CORDIALLY INVITED</p>
        <div className="paper-logo"><img src={info.logo} alt={info.academy}/></div>
        <Ornament/>
        <p className="question-top" lang="en">YOU’VE STUDIED ENGLISH.</p>
        <h1 ref={title} tabIndex={-1} lang="en">But can you<br/><em>use it?</em></h1>
        <p className="translation">Has estudiado inglés.<br/>Pero ¿puedes utilizarlo?</p>
        <div className="hero-bee" aria-hidden="true"><Bee/></div>
        <p className="different" lang="en">Maybe it’s time to experience a different approach.</p>
        <p className="different-es">Quizá es momento de descubrir una forma diferente de aprender.</p>
        <Ornament/>
      </header>
      <section className="paper-body">
        <div className="demo-section reveal">
          <p className="small-label academy-line">BEE SMART ENGLISH ACADEMY</p>
          <p className="invitation-line">Te invita a descubrir una nueva perspectiva del aprendizaje del inglés.</p>
          <div className="demo-title"><span aria-hidden="true">✦</span><h2 lang="en">FREE DEMO CLASS</h2><p>CLASE DEMOSTRATIVA GRATUITA</p><span aria-hidden="true">✦</span></div>
          <p className="description">Descubre por qué aprender inglés es importante, conoce nuestra metodología y explora nuevas oportunidades para tu futuro.</p>
          <Flight variant="flight-demo"/>
        </div>
        <Ornament/>
        <EventDetails/>
      </section>
      <section className="rsvp-section reveal" aria-labelledby="booking-title"><Sparkles/><Flight variant="flight-rsvp"/><AttendanceForm info={info}/></section>
      <footer className="paper-footer"><Ornament/><Bee/><p className="small-label">BEE SMART ENGLISH ACADEMY</p><strong lang="en">Learn. Practice. Speak.</strong><p>Aprende. Practica. Comunícate.</p><p className="brand-slogan" lang="en">Speak English. Build Opportunities.</p></footer>
    </article>
  </main>}</div>;
}
