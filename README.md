# SIKKO Express — Landing page

Landing page de SIKKO Express (expédition de colis Afrique ⇄ Europe) : présentation, destinations, demande de devis et contact.

## Lancer le projet

```bash
npm install
npm run dev
```

Pour la mise en ligne : `npm run build`, puis déployer le dossier `dist` (Vercel, Netlify…).

## À remplir

Toutes les coordonnées sont dans `src/config.js` :

- `whatsapp` : numéro au format international, chiffres uniquement. Le formulaire de devis ouvre alors WhatsApp avec la demande déjà rédigée.
- `email` : utilisé si aucun numéro WhatsApp n'est renseigné.
- `telephoneAffiche`, `emailAffiche`, `adresse`, `horaires` : textes affichés dans la section Contact.

## Structure

- `src/sections/Hero.jsx` — ciel animé avec les avions, titre, boutons
- `src/sections/Etapes.jsx` — les 3 étapes
- `src/sections/Destinations.jsx` — les 7 pays
- `src/sections/Devis.jsx` — formulaire « carte d'embarquement »
- `src/sections/Contact.jsx` — contact et pied de page
- `src/styles.css` — couleurs, typographie, animations
