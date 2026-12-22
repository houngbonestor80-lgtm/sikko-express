import { CONTACT } from '../config.js'

export default function Contact() {
  const wa = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}` : '#devis'
  const mail = CONTACT.email ? `mailto:${CONTACT.email}` : '#devis'

  return (
    <footer id="contact" className="sombre">
      <div className="wrap contact">
        <div className="contact__haut">
          <div className="contact__texte" data-reveal>
            <h2 className="h titre-section">Parlez-nous<br /><span className="ambre">directement.</span></h2>
            <p>
              SIKKO Express a été fondée par <strong>François MEVO</strong>, avec <strong>Vaudens HOUNKPETO</strong> comme
              adjoint. Une question sur un envoi ? Ils vous répondent.
            </p>
          </div>
          <div className="contact__cartes">
            <a href={wa} className="carte carte--ambre btn" data-reveal>
              <span><span className="mono">WHATSAPP / TÉLÉPHONE</span><strong>{CONTACT.telephoneAffiche}</strong></span>
              <span className="h">→</span>
            </a>
            <a href={mail} className="carte btn" data-reveal>
              <span><span className="mono ciel">E-MAIL</span><strong>{CONTACT.emailAffiche}</strong></span>
              <span className="h">→</span>
            </a>
            <div className="carte" data-reveal>
              <span><span className="mono ciel">AGENCE</span><strong>{CONTACT.adresse} · {CONTACT.horaires}</strong></span>
            </div>
          </div>
        </div>
        <div className="contact__bas">
          <span>© {new Date().getFullYear()} SIKKO Express</span>
          <span className="mono">AFRIQUE ⇄ EUROPE</span>
        </div>
      </div>
    </footer>
  )
}
