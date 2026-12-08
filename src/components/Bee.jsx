export default function Bee({ className = '' }) {
  return (
    <svg className={`bee ${className}`} viewBox="0 0 180 150" fill="none" aria-hidden="true">
      <g className="bee-wing bee-wing--left">
        <path d="M88 66C44 62 14 36 27 19C41 1 75 24 88 66Z" fill="#FFFDF5" stroke="#E4B74F" strokeWidth="2.5"/>
        <path d="M88 66C59 44 42 32 34 28" stroke="#E4B74F" strokeWidth="1.5" strokeLinecap="round" opacity=".65"/>
      </g>
      <g className="bee-wing bee-wing--right">
        <path d="M89 65C95 28 126 7 143 19C163 35 132 61 89 65Z" fill="#FFFDF5" stroke="#E4B74F" strokeWidth="2.5"/>
        <path d="M89 65C112 41 130 30 139 27" stroke="#E4B74F" strokeWidth="1.5" strokeLinecap="round" opacity=".65"/>
      </g>
      <path d="M42 103 23 113 41 119" fill="#071D35" stroke="#071D35" strokeWidth="2" strokeLinejoin="round"/>
      <ellipse cx="74" cy="99" rx="42" ry="31" transform="rotate(-19 74 99)" fill="#F5C64F" stroke="#071D35" strokeWidth="3"/>
      <path d="M45 80C48 96 55 112 66 129L49 125C39 113 35 95 45 80ZM70 70C75 90 87 111 97 119L109 107C94 92 91 82 88 68Z" fill="#071D35"/>
      <path d="M111 61Q99 38 110 33M132 57Q148 37 157 43" stroke="#071D35" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="110" cy="33" r="4" fill="#071D35"/><circle cx="157" cy="43" r="4" fill="#071D35"/>
      <circle cx="120" cy="82" r="28" fill="#071D35"/>
      <ellipse cx="113" cy="79" rx="4.5" ry="6" fill="#FFFDF5"/><ellipse cx="134" cy="76" rx="4.5" ry="6" fill="#FFFDF5"/>
      <path d="M119 92Q126 98 132 90" stroke="#FFFDF5" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="106" cy="89" r="4" fill="#F4BE54" opacity=".75"/><circle cx="139" cy="86" r="4" fill="#F4BE54" opacity=".75"/>
      <path d="M57 128 53 138M82 127 87 137" stroke="#071D35" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}
