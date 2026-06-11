# Portfolio — Roro

Site portfolio personnel, style cinématographique / immersif.

## Structure

```
portfolio/
├── index.html          ← page principale
├── css/
│   └── style.css       ← tous les styles
├── js/
│   ├── stars.js        ← animation étoiles + nébuleuses (canvas)
│   └── main.js         ← navbar, scroll reveal, menu mobile
└── README.md
```

## Personnalisation rapide

### Changer l'email de contact
Dans `index.html`, cherche :
```html
<a href="mailto:votre@email.com" class="btn-primary btn-large">
```
Remplace `votre@email.com` par ton adresse réelle.

### Liens réseaux sociaux
Dans la section Contact :
```html
<a href="#" class="contact-link">GitHub</a>
<a href="#" class="contact-link">LinkedIn</a>
<a href="#" class="contact-link">YouTube</a>
```
Remplace les `#` par tes URLs.

### Couleurs (tokens CSS)
Tout est dans `:root {}` au début de `style.css` :
- `--purple` / `--purple-light` : couleur signature (violet)
- `--accent` / `--accent-light` : bleu cosmique
- `--text` / `--text-muted` : texte principal et secondaire

### Niveaux de compétences
Dans `index.html`, chaque barre de compétence a un style inline :
```html
<div class="skill-fill" style="--w:85%"></div>
```
Change la valeur (0–100%) pour ajuster.

## Déploiement

Ce site est en HTML/CSS/JS pur — aucune dépendance à installer.
Il suffit d'ouvrir `index.html` dans un navigateur, ou de déposer le dossier
sur n'importe quel hébergement statique (Netlify, Vercel, GitHub Pages, etc.).

### GitHub Pages (gratuit)
1. Crée un repo GitHub public
2. Pousse le contenu du dossier `portfolio/`
3. Dans Settings → Pages → Source : `main` / `root`
4. Ton site est en ligne à `https://tonpseudo.github.io/nom-du-repo`
