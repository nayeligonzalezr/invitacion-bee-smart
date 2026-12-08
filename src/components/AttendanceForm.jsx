import { useState } from 'react';
import { FiCalendar, FiClock, FiCheck, FiChevronDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function AttendanceForm({ info }) {
  const [dateId, setDateId] = useState('');
  const [timeId, setTimeId] = useState('');
  const date = info.dates.find(item => item.id === dateId);
  const time = info.times.find(item => item.id === timeId);
  const ready = Boolean(date && time);
  const message = ready ? `¡Hola, Bee Smart English Academy! 🐝\nMe gustaría confirmar mi asistencia a la clase demostrativa gratuita de inglés.\n\n📅 Fecha: ${date.label}\n🕒 Horario: ${time.message}\n📍 Lugar: ${info.venue}, Tepeapulco.\n\n¿Podrían confirmarme la disponibilidad de este horario? ¡Muchas gracias!` : '';
  const whatsappUrl = `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(message)}`;
  return <div className="booking">
    <p className="small-label" lang="en">CONFIRM YOUR ATTENDANCE!</p>
    <h2 id="booking-title">¡Confirma tu <em>asistencia!</em></h2>
    <p className="booking-intro">Elige la fecha y el horario de tu preferencia.</p>
    <div className="limited"><span aria-hidden="true">✦</span><div><span lang="en">Limited seats available.</span><br/>Lugares limitados.</div><span aria-hidden="true">✦</span></div>
    <form onSubmit={event => { event.preventDefault(); if (ready) window.open(whatsappUrl, '_blank', 'noopener,noreferrer'); }}>
      <fieldset><legend><FiCalendar/> Selecciona la fecha</legend><div className="date-options">
        {info.dates.map(d => <label key={d.id} className={`date-option ${dateId === d.id ? 'selected' : ''}`}>
          <input type="radio" name="date" value={d.id} checked={dateId === d.id} onChange={() => { setDateId(d.id); setTimeId(''); }} required/>
          <span className="date-indicator" aria-hidden="true">{dateId === d.id && <FiCheck/>}</span>
          <span className="date-weekday">{d.weekday}</span>
          <strong>{d.day}</strong>
          <small>DICIEMBRE</small>
        </label>)}
      </div></fieldset>
      <label className="time-label" htmlFor="session-time"><FiClock/> Selecciona el horario</label>
      <div className="select-wrap"><select id="session-time" value={timeId} disabled={!date} required onChange={event => setTimeId(event.target.value)}><option value="">{date ? 'Elige tu horario' : 'Primero selecciona la fecha'}</option>{info.times.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}</select><FiChevronDown aria-hidden="true"/></div>
      <div className="summary" aria-live="polite">{ready ? <><FiCheck/><div className="summary-content"><strong>Tu sesión seleccionada</strong><span>{date.weekday} {date.day} de diciembre</span><span>{time.label}</span></div></> : <><FiCalendar/><span>{date ? 'Ahora selecciona tu horario.' : 'Selecciona una fecha y un horario para continuar.'}</span></>}</div>
      <button type="submit" className="whatsapp-button" disabled={!ready}><FaWhatsapp/> Confirmar asistencia por WhatsApp</button>
      <p className="booking-note">Se abrirá WhatsApp con tu mensaje listo para enviar. La academia confirmará la disponibilidad.</p>
    </form>
  </div>;
}
