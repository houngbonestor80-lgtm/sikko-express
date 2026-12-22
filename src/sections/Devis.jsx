import { useState } from 'react'
import { CONTACT, PAYS } from '../config.js'

function Champ({ id, label, pleine, children }) {
  return (
    <div className={'champ' + (pleine ? ' champ--pleine' : '')}>
      <label htmlFor={id} className="mono">{label}</label>
      {children}
    </div>
  )
}

function Pays({ id, placeholder }) {
  return (
    <select id={id} name={id} className="f" required defaultValue="">
      <option value="" disabled>{placeholder}</option>
      {PAYS.map((p) => <option key={p}>{p}</option>)}
      <option>Autre</option>
    </select>
  )
}

// Envoie la demande sur WhatsApp (ou par e-mail si pas de numéro configuré).
function envoyer(d) {
  const texte = [
    'Bonjour SIKKO Express, je souhaite un devis :',
    `• Nom : ${d.nom}`,
    `• Téléphone : ${d.tel}`,
    `• De : ${d.depart} → Vers : ${d.arrivee}`,
    d.poids ? `• Poids : ${d.poids} kg` : null,
    `• Type : ${d.type}`,
    d.msg ? `• Contenu : ${d.msg}` : null,
  ].filter(Boolean).join('\n')

  if (CONTACT.whatsapp) {
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(texte)}`, '_blank', 'noopener')
  } else if (CONTACT.email) {
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Demande de devis')}&body=${encodeURIComponent(texte)}`
  }
}

export default function Devis() {
  const [envoye, setEnvoye] = useState(null)

  function onSubmit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    envoyer(d)
    setEnvoye(d.nom.trim().split(' ')[0])
  }

  return (
    <section id="devis" className="section wrap">
      <div className="entete">
        <h2 className="h titre-section" data-reveal>Votre carte<br />d'embarquement</h2>
        <p className="entete__texte">Remplissez-la, c'est votre demande de devis. On vous rappelle avec le prix.</p>
      </div>

      <div className="billet" data-reveal>
        <div className="billet__form">
          {envoye === null ? (
            <form onSubmit={onSubmit} className="grille-form">
              <Champ id="nom" label="PASSAGER · NOM"><input id="nom" name="nom" className="f" required autoComplete="name" /></Champ>
              <Champ id="tel" label="TÉLÉPHONE / WHATSAPP"><input id="tel" name="tel" type="tel" className="f" required autoComplete="tel" /></Champ>
              <Champ id="depart" label="DE"><Pays id="depart" placeholder="Pays de départ" /></Champ>
              <Champ id="arrivee" label="VERS"><Pays id="arrivee" placeholder="Pays d'arrivée" /></Champ>
              <Champ id="poids" label="POIDS (KG)"><input id="poids" name="poids" type="number" min="0" step="0.5" className="f" /></Champ>
              <Champ id="type" label="TYPE D'ENVOI">
                <select id="type" name="type" className="f">
                  <option>Colis standard</option>
                  <option>Documents</option>
                  <option>Envoi volumineux</option>
                </select>
              </Champ>
              <Champ id="msg" label="CONTENU DU COLIS (FACULTATIF)" pleine>
                <textarea id="msg" name="msg" rows="2" className="f" />
              </Champ>
              <button type="submit" className="btn btn--nuit btn--plein">Envoyer ma demande de devis ✈</button>
            </form>
          ) : (
            <div className="merci">
              <span className="mono bleu">DEMANDE ENREGISTRÉE</span>
              <p className="h merci__titre">Bon vol{envoye ? `, ${envoye}` : ''} !</p>
              <p>Votre demande est partie. L'équipe SIKKO Express vous rappelle avec votre devis.</p>
              <button type="button" className="btn btn--contour-nuit" onClick={() => setEnvoye(null)}>Faire une autre demande</button>
            </div>
          )}
        </div>

        <div className="billet__talon">
          <div><span className="mono">COMPAGNIE</span><span className="h billet__nom">SIKKO express</span></div>
          <div className="billet__trajet" aria-label="Afrique vers Europe">
            <span className="h">AF</span>
            <svg width="60" height="20" viewBox="0 0 60 20" aria-hidden="true"><path d="M2 10h50" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" /><path d="M60 10 50 4v12Z" fill="#FFB020" /></svg>
            <span className="h">EU</span>
          </div>
          <div><span className="mono">RÉPONSE</span><strong>Par téléphone ou WhatsApp</strong></div>
        </div>
      </div>
    </section>
  )
}
