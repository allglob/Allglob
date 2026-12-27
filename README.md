# ALLGLOB – Prototype HTML

Prototype statique responsive destiné à guider l’intégration du site `allglob.net`.

## Pages

- `index.html` : accueil
- `a-propos.html` : histoire, mission, vision et valeurs
- `services.html` : six services détaillés
- `secteurs.html` : secteurs avec filtre interactif
- `marches.html` : Maroc, Afrique, Turquie et Europe
- `solutions.html` : parcours Export, Sourcing et Programmes économiques
- `contact.html` : formulaire et FAQ

## Fichiers partagés

- `styles.css` : charte graphique, composants et responsive
- `script.js` : menu mobile, filtres, année automatique et démonstration des formulaires

## À faire avant production

1. Conserver le PNG officiel fourni dans dist/images/allglob-logo.png. Le cadrage CSS masque uniquement les marges blanches.
2. Héberger localement les photos et renseigner leurs crédits/licences.
3. Les formulaires Contact et Solutions envoient directement à Formspree (aucun serveur PHP requis). Configurer et vérifier le destinataire contact@allglob.net dans Formspree. Pour changer de compte formulaire, modifier action dans contact.html et solutions.html. Les liens de contact sont configurés dans contact-config.js ; actualiser également les adresses HTML de secours. Après mise en ligne, vérifier la réception en boîte mail avec un essai.
4. Confirmer l’e-mail, le téléphone, l’adresse et les horaires.
5. Créer les pages Mentions légales, Confidentialité et Cookies.
6. Ajouter la gestion du consentement et les protections anti-spam.
7. Configurer SEO, sitemap, robots.txt, analytics et Search Console.

## Prévisualisation locale

Ouvrir `dist/index.html` ou servir le dossier `dist` avec un serveur HTTP statique.
