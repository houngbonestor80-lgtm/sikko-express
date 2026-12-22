// Coordonnées de SIKKO Express — à remplir avec les vraies informations.
// WhatsApp : numéro au format international, chiffres uniquement (ex. 241XXXXXXXX).
export const CONTACT = {
  whatsapp: '',
  telephoneAffiche: '[NUMÉRO]',
  email: '',
  emailAffiche: '[E-MAIL]',
  adresse: '[ADRESSE]',
  horaires: '[HORAIRES]',
}

export const AFRIQUE = [
  { code: 'GA', nom: 'Gabon' },
  { code: 'CM', nom: 'Cameroun' },
  { code: 'CG', nom: 'Congo' },
  { code: 'CI', nom: "Côte d'Ivoire" },
]

export const EUROPE = [
  { code: 'FR', nom: 'France' },
  { code: 'GB', nom: 'Angleterre' },
  { code: 'IT', nom: 'Italie' },
]

export const PAYS = [...AFRIQUE, ...EUROPE].map((p) => p.nom)
