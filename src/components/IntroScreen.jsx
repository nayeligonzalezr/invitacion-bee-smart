import { FiMail, FiArrowRight } from 'react-icons/fi';
import Bee from './Bee';

export default function IntroScreen({ info, onEnter }) {
  return <main className="intro-stage">
    <article className="envelope-cover" aria-label="Portada de la invitación">
      <p className="cover-kicker" lang="en">A SPECIAL INVITATION</p>
      <div className="envelope-art" aria-hidden="true">
        <div className="envelope-back"/>
        <div className="envelope-letter"><img src={info.logo} alt=""/><span>YOU'RE INVITED!</span><i>✦</i></div>
        <div className="envelope-front"/><div className="envelope-seal">B<span>✦</span></div>
        <div className="cover-bee"><Bee/></div>
        <span className="cover-spark">✧</span><span className="cover-spark cover-spark--second">✦</span><div className="cover-bee cover-bee--second"><Bee/></div>
      </div>
      <p className="cover-overline">Bee Smart English Academy</p>
      <h1>Estás <em>invitado.</em></h1>
      <p className="cover-sub">A una experiencia diferente de inglés.</p>
      <p className="cover-date">29 & 30 <span>·</span> DICIEMBRE 2026</p>
      <button className="gold-button" type="button" onClick={onEnter}><FiMail/> Abrir invitación <FiArrowRight/></button>
      <p className="cover-foot" lang="en">Learn. Practice. Speak.</p>
    </article>
  </main>;
}
