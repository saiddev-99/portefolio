# 🚀 Portefeuille Web Moderne

Un portefeuille web moderne et responsive créé avec HTML, CSS et JavaScript vanilla. Design élégant avec mode sombre/clair et animations fluides.

## ✨ Fonctionnalités

### 🎨 Design
- **Responsive** : S'adapte à tous les écrans (desktop, tablette, mobile)
- **Mode sombre/clair** : Basculement automatique sauvegardé
- **Design moderne** : Interface élégante avec gradients et animations
- **Animations fluides** : Effets d'entrée et interactions immersives

### 🧭 Navigation
- **Navigation fixe** : Navbar avec effet de transparence au scroll
- **Menu mobile** : Hamburger menu pour les petits écrans
- **Scroll fluide** : Navigation automatique entre les sections
- **Indicateur actif** : Mise en évidence de la section courante

### 📱 Interactivité
- **Formulaire de contact** : Validation et notifications
- **Animations CSS** : Effets hover et transitions
- **Effets parallaxe** : Mouvement subtil des éléments
- **Easter egg** : Code Konami pour une surprise ! 🎉

## 🏗️ Structure du Projet

```
Portefolio/
├── index.html          # Page principale
├── styles.css          # Styles et animations
├── script.js           # Fonctionnalités JavaScript
└── README.md           # Documentation
```

## 🎯 Sections Incluses

1. **🏠 Accueil** : Introduction avec avatar et boutons d'action
2. **👨‍💻 À propos** : Présentation personnelle avec statistiques
3. **🛠️ Projets** : Showcase de 3 projets avec liens
4. **💡 Compétences** : Grille de compétences par catégorie
5. **📞 Contact** : Formulaire et informations de contact

## 🚀 Installation et Utilisation

### 1. Lancer le projet
```bash
# Ouvrir le fichier index.html dans un navigateur
open index.html
```

### 2. Serveur local (recommandé)
```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server

# Avec VS Code Live Server
# Installer l'extension Live Server et cliquer sur "Go Live"
```

### 3. Accéder au site
Ouvrir `http://localhost:8000` dans votre navigateur

## 🛠️ Personnalisation

### 🎨 Couleurs et Thème
Modifiez les variables CSS dans `styles.css` :

```css
:root {
    --primary-color: #3b82f6;      /* Couleur principale */
    --primary-dark: #2563eb;       /* Couleur principale foncée */
    --accent-color: #06b6d4;       /* Couleur d'accent */
    /* ... autres variables */
}
```

### 📝 Contenu Personnel
Dans `index.html`, remplacez :

- **Nom** : "Votre Nom" par votre nom
- **Titre** : "Développeur Web Passionné"
- **Description** : Votre présentation personnelle
- **Projets** : Vos vrais projets avec liens
- **Compétences** : Vos technologies maîtrisées
- **Contact** : Vos vraies informations

### 🖼️ Images
Remplacez l'avatar par votre photo :

```html
<!-- Remplacer l'icône par une vraie photo -->
<div class="hero-avatar">
    <img src="votre-photo.jpg" alt="Votre nom">
</div>
```

### 🔗 Liens Sociaux
Mettez à jour les liens dans la section contact :

```html
<div class="social-links">
    <a href="https://github.com/votre-username" class="social-link">
        <i class="fab fa-github"></i>
    </a>
    <a href="https://linkedin.com/in/votre-profile" class="social-link">
        <i class="fab fa-linkedin"></i>
    </a>
    <!-- ... autres liens -->
</div>
```

## 🎪 Fonctionnalités Avancées

### 🌙 Mode Sombre
Le thème est automatiquement sauvegardé dans le localStorage :

```javascript
// Forcer un thème spécifique
document.documentElement.setAttribute('data-theme', 'dark');
```

### 📱 Navigation Mobile
Le menu mobile se ferme automatiquement :
- Après clic sur un lien
- Lors du redimensionnement de l'écran

### 🎯 Formulaire de Contact
Validation intégrée avec notifications :
- Vérification des champs obligatoires
- Validation de l'email
- Messages de succès/erreur

### 🎨 Animations
Animations déclenchées au scroll :
- Entrée progressive des éléments
- Effets parallaxe subtils
- Transitions fluides

## 🔧 Customisation Avancée

### Ajouter une Section
1. Créer le HTML dans `index.html`
2. Ajouter les styles dans `styles.css`
3. Mettre à jour la navigation

### Modifier les Animations
Personnalisez les keyframes CSS :

```css
@keyframes votre-animation {
    0% { transform: translateY(0); }
    100% { transform: translateY(-10px); }
}
```

### Intégrer des APIs
Pour un formulaire de contact fonctionnel :

```javascript
// Exemple avec EmailJS
emailjs.send('service_id', 'template_id', formData)
    .then(response => {
        showNotification('Message envoyé !', 'success');
    });
```

## 🌟 Conseils d'Amélioration

### SEO
- Optimiser les meta descriptions
- Ajouter des mots-clés pertinents
- Créer un sitemap.xml

### Performance
- Compresser les images
- Minifier CSS/JS
- Utiliser un CDN

### Accessibilité
- Ajouter des attributs alt aux images
- Améliorer la navigation clavier
- Tester avec des lecteurs d'écran

## 🎭 Easter Egg

Essayez le code Konami sur votre clavier :
`↑ ↑ ↓ ↓ ← → ← → B A`

## 🤝 Contribution

N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Partager vos versions personnalisées

## 📄 Licence

Ce projet est libre d'utilisation. Vous pouvez le modifier et l'adapter selon vos besoins.

## 🚀 Déploiement

### GitHub Pages
1. Créer un repo sur GitHub
2. Pousser les fichiers
3. Activer GitHub Pages dans les paramètres

### Netlify
1. Connecter votre repo GitHub
2. Déploiement automatique à chaque push

### Vercel
1. Importer le projet depuis GitHub
2. Déploiement instantané

---

**Créé avec ❤️ pour les développeurs passionnés**

*Bonne chance avec votre portefeuille !* 🌟 