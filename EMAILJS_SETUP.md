# 📧 Configuration EmailJS - Guide Complet

## 🎯 **Objectif**
Rendre le formulaire de contact de votre portefeuille **fonctionnel** pour recevoir des emails directement.

## 🚀 **Étape 1 : Créer un compte EmailJS**

### 1. Aller sur [EmailJS.com](https://www.emailjs.com/)
- Cliquer sur **"Sign Up"**
- Créer un compte gratuit (100 emails/mois)
- Valider votre email

### 2. Se connecter au dashboard
- Aller sur [Dashboard EmailJS](https://dashboard.emailjs.com/)

## 🔧 **Étape 2 : Configurer un service email**

### 1. Créer un nouveau service
- Dans le dashboard, cliquer sur **"Add New Service"**
- Choisir **"Gmail"** (recommandé)

### 2. Configuration Gmail
- **Service ID** : Notez-le (ex: `service_xyz123`)
- **Gmail Address** : Votre email Gmail
- **Password** : Utilisez un **mot de passe d'application**

### 3. Créer un mot de passe d'application Gmail
1. Aller dans votre compte Google
2. Sécurité → Validation en deux étapes
3. Mots de passe des applications
4. Générer un nouveau mot de passe
5. Copier le mot de passe (16 caractères)

### 4. Finaliser le service
- Coller le mot de passe d'application
- Cliquer sur **"Add Service"**

## 📝 **Étape 3 : Créer un template email**

### 1. Créer un nouveau template
- Dans le dashboard, cliquer sur **"Create New Template"**

### 2. Configuration du template
```
Template Name: Contact Portfolio
Template ID: (sera généré automatiquement)

Template Content:
Subject: Nouveau message depuis votre portfolio - {{subject}}

Body:
Bonjour Ahmed-Said,

Vous avez reçu un nouveau message depuis votre portfolio :

Nom: {{from_name}}
Email: {{from_email}}
Sujet: {{subject}}

Message:
{{message}}

---
Envoyé automatiquement depuis votre portfolio
```

### 3. Sauvegarder le template
- Cliquer sur **"Save"**
- Notez le **Template ID** généré

## 🔑 **Étape 4 : Récupérer les identifiants**

### 1. Public Key
- Aller dans **"Account"** → **"General"**
- Copier votre **Public Key**

### 2. Service ID
- Dans **"Email Services"**
- Copier le **Service ID** de votre service Gmail

### 3. Template ID
- Dans **"Email Templates"**
- Copier le **Template ID** de votre template

## 🛠️ **Étape 5 : Configurer le code**

### 1. Ouvrir le fichier `script.js`
### 2. Remplacer les valeurs dans `EMAIL_CONFIG` :

```javascript
const EMAIL_CONFIG = {
    publicKey: 'VOTRE_PUBLIC_KEY_ICI',     // Ex: 'user_xyz123abc'
    serviceId: 'VOTRE_SERVICE_ID_ICI',     // Ex: 'service_gmail'
    templateId: 'VOTRE_TEMPLATE_ID_ICI'    // Ex: 'template_contact'
};
```

### 3. Exemple complet :
```javascript
const EMAIL_CONFIG = {
    publicKey: 'user_abc123def456',
    serviceId: 'service_gmail_789',
    templateId: 'template_contact_xyz'
};
```

## 🧪 **Étape 6 : Tester le fonctionnement**

### 1. Ouvrir votre portefeuille
- Actualiser la page web
- Aller à la section Contact

### 2. Tester l'envoi
- Remplir le formulaire
- Cliquer sur "Envoyer le message"
- Vérifier les messages dans la console (F12)

### 3. Vérifier la réception
- Regarder votre boîte Gmail
- L'email devrait arriver sous quelques minutes

## 🎉 **Résultat attendu**

### ✅ **Fonctionnement correct** :
- Message "Message envoyé avec succès !"
- Email reçu dans votre Gmail
- Formulaire réinitialisé

### ❌ **Problèmes courants** :
- **Erreur 401** : Vérifiez votre Public Key
- **Erreur 404** : Vérifiez Service ID ou Template ID
- **Pas d'email reçu** : Vérifiez le service Gmail

## 🔧 **Dépannage**

### Console du navigateur (F12)


- Regardez les messages d'erreur
- Vérifiez les identifiants
- Testez la connexion

### Vérifications
1. **Public Key** : Correct et actif
2. **Service Gmail** : Bien configuré et testé
3. **Template** : Sauvegardé et publié
4. **Mot de passe** : Mot de passe d'application Gmail

## 📞 **Support**

### En cas de problème :
1. Vérifiez la [documentation EmailJS](https://www.emailjs.com/docs/)
2. Testez chaque étape une par une
3. Vérifiez la console du navigateur
4. Contactez le support EmailJS si nécessaire

---

**Une fois configuré, votre formulaire de contact sera 100% fonctionnel !** 🚀

*N'oubliez pas de tester avec un vrai email pour vérifier que tout fonctionne.* 