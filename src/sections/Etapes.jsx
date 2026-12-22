import { Avion } from './Avion.jsx'

const ETAPES = [
  { n: '01 — DÉPART', titre: 'Vous remplissez le devis', texte: "D'où part le colis, où il va, son poids. Deux minutes, pas plus." },
  { n: '02 — ESCALE', titre: 'On vous rappelle', texte: "L'équipe vous recontacte par téléphone ou WhatsApp avec un prix clair." },
  { n: '03 — ARRIVÉE', titre: "Votre colis s'envole", texte: "On s'occupe de l'expédition jusqu'au pays de destination." },
]

export default function Etapes() {
  return (
    <section id="etapes" className="section wrap">
      <h2 className="h titre-section" data-reveal>
        Trois étapes, <span className="bleu">zéro casse-tête.</span>
      </h2>
      <div className="piste" aria-hidden="true" data-reveal>
        <Avion color="#2F5BFF" className="piste__avion" />
      </div>
      <div className="etapes">
        {ETAPES.map((e, i) => (
          <div key={e.n} className="etape" data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
            <span className="mono bleu">{e.n}</span>
            <h3 className="h">{e.titre}</h3>
            <p>{e.texte}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
