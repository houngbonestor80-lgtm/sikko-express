import { AVION_D, Logo } from './Avion.jsx'

const ROUTES = [
  { d: 'M640 720 C 820 380, 1060 260, 1330 150', color: '#9EC5FF', plane: '#F4F6FA', dur: '11s', begin: '0s', w: 2 },
  { d: 'M760 760 C 960 520, 1160 360, 1380 300', color: '#FFB020', plane: '#FFB020', dur: '14s', begin: '-5s', w: 2 },
  { d: 'M560 800 C 700 520, 980 420, 1250 90', color: '#9EC5FF', plane: '#9EC5FF', dur: '17s', begin: '-9s', w: 1.4, small: true },
]

function Ciel() {
  return (
    <svg className="hero__ciel" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="980" cy="1500" r="900" fill="#132552" stroke="#24407F" />
      <ellipse cx="980" cy="1500" rx="420" ry="900" fill="none" stroke="#1C3268" />
      <ellipse cx="980" cy="1500" rx="720" ry="900" fill="none" stroke="#1C3268" />
      <g className="nuage" fill="#1A2D5E"><ellipse cx="1080" cy="170" rx="90" ry="26" /><ellipse cx="1130" cy="152" rx="60" ry="30" /></g>
      <g className="nuage nuage--lent" fill="#16285A"><ellipse cx="760" cy="320" rx="110" ry="24" /><ellipse cx="720" cy="304" rx="55" ry="26" /></g>
      <g className="nuage" fill="#1A2D5E"><ellipse cx="1290" cy="420" rx="80" ry="20" /></g>
      {ROUTES.map((r) => (
        <path key={r.d} d={r.d} className="trainee" fill="none" stroke={r.color} strokeWidth={r.w} opacity={r.small ? 0.6 : 1} />
      ))}
      {ROUTES.map((r) => (
        <g key={'p' + r.d}>
          <path d={AVION_D} fill={r.plane} transform={r.small ? 'scale(.7)' : undefined} />
          <animateMotion dur={r.dur} begin={r.begin} repeatCount="indefinite" rotate="auto" path={r.d} />
        </g>
      ))}
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <Ciel />
      <header className="nav wrap">
        <a href="#accueil" className="nav__logo">
          <Logo />
          <span className="h">SIKKO<span className="nav__logo-x"> express</span></span>
        </a>
        <nav aria-label="Navigation principale" className="nav__liens">
          <a href="#etapes">Comment ça marche</a>
          <a href="#destinations">Destinations</a>
          <a href="#contact">Contact</a>
          <a href="#devis" className="btn btn--ambre">Demander un devis</a>
        </nav>
      </header>

      <div className="hero__contenu wrap">
        <p className="mono hero__sur rise">
          <span className="clignote">●</span> EMBARQUEMENT IMMÉDIAT · AFRIQUE ⇄ EUROPE
        </p>
        <h1 className="h hero__titre rise d2">
          Votre colis<br />décolle <span className="ambre">aujourd'hui.</span>
        </h1>
        <p className="hero__texte rise d3">
          SIKKO Express expédie vos colis entre le Gabon, le Cameroun, le Congo, la Côte d'Ivoire et l'Europe :
          France, Angleterre, Italie. Dites-nous ce que vous envoyez, on vous donne un prix.
        </p>
        <div className="hero__actions rise d3">
          <a href="#devis" className="btn btn--ambre btn--grand">Demander un devis →</a>
          <a href="#contact" className="btn btn--contour btn--grand">Nous contacter</a>
        </div>
      </div>
    </section>
  )
}
