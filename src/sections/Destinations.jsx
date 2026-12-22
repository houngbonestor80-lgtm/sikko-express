import { AFRIQUE, EUROPE } from '../config.js'

function Groupe({ titre, pays, couleur }) {
  return (
    <div className="dest__groupe">
      <p className="mono dest__titre" style={{ color: couleur }}>{titre}</p>
      <div className="tuiles">
        {pays.map((p, i) => (
          <div key={p.code} className="tuile" data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
            <span className="h tuile__code" style={{ color: couleur }}>{p.code}</span>
            <span className="tuile__nom">{p.nom}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Destinations() {
  return (
    <section id="destinations" className="sombre">
      <div className="section wrap">
        <div className="entete">
          <h2 className="h titre-section" data-reveal>Où on vous emmène</h2>
          <p className="mono ciel">7 DESTINATIONS · 2 CONTINENTS</p>
        </div>
        <div className="dest">
          <Groupe titre="AFRIQUE" pays={AFRIQUE} couleur="#FFB020" />
          <Groupe titre="EUROPE" pays={EUROPE} couleur="#9EC5FF" />
        </div>
      </div>
    </section>
  )
}
