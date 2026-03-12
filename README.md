# STARK — Page de Paiement Sécurisée

## 📁 Fichiers
```
stark-payment/
├── paiement.html              ← Page de paiement (envoyer aux clients)
├── api/
│   └── create-payment-intent.js  ← Backend Stripe (Vercel/Netlify)
└── README.md
```

---

## ⚡ Mise en place en 5 minutes

### 1. Clés Stripe
1. Créez un compte sur [stripe.com](https://stripe.com)
2. Dashboard Stripe → **Développeurs** → **Clés API**
3. Copiez votre **clé publique** (`pk_live_...` ou `pk_test_...`)
4. Dans `paiement.html`, remplacez :
   ```js
   const STRIPE_PUBLIC_KEY = 'pk_live_VOTRE_CLE_ICI';
   ```

### 2. Backend (Vercel — recommandé)
```bash
# Dans votre projet
npm install stripe
vercel env add STRIPE_SECRET_KEY
# → collez votre sk_live_...
vercel deploy
```
Le fichier `api/create-payment-intent.js` est automatiquement détecté par Vercel.

**Netlify :** déplacez le fichier dans `/netlify/functions/` et décommentez le code Netlify en bas du fichier.

### 3. Héberger `paiement.html`
Uploadez `paiement.html` à la racine de votre projet Vercel/Netlify. Il sera accessible à `https://votre-site.com/paiement.html`.

---

## 🔗 Générateur de liens clients

Envoyez à chaque client un lien personnalisé :

```
https://votre-site.com/paiement.html?projet=Site+Vitrine&montant=1880&client=ACME+Corp&acompte=50&options=Motion+Design,WebGL
```

### Paramètres disponibles

| Paramètre | Description | Exemple |
|-----------|-------------|---------|
| `projet`  | Nom du projet | `Site+Vitrine` |
| `montant` | Total HT en € | `1880` |
| `client`  | Nom de la société | `ACME+Corp` |
| `acompte` | % à payer maintenant (50 ou 100) | `50` |
| `options` | Liste des options séparées par virgule | `Motion+Design,WebGL` |
| `ref`     | Référence commande (auto si absent) | `STARK-2025-001` |
| `devise`  | Devise Stripe | `eur` |

### Exemples de liens

**Acompte 50% - Site Vitrine + Motion Design :**
```
/paiement.html?projet=Site+Vitrine&montant=1880&client=Studio+Photo&acompte=50&options=Motion+Design
```

**Paiement intégral - Landing Page :**
```
/paiement.html?projet=Landing+Page&montant=990&client=Boutique+XYZ&acompte=100
```

**E-commerce complet :**
```
/paiement.html?projet=E-commerce&montant=3500&client=Marque+Mode&acompte=50&options=WebGL,CMS+Back-office,SEO+avancé&ref=STARK-2025-042
```

---

## 🧪 Mode Test Stripe

Pour tester sans vrai paiement, utilisez les cartes de test Stripe :

| Carte | Numéro | Résultat |
|-------|--------|----------|
| Succès | `4242 4242 4242 4242` | Paiement accepté |
| 3D Secure | `4000 0025 0000 3155` | Auth requise |
| Refusée | `4000 0000 0000 9995` | Insuffisance de fonds |

Date : n'importe quelle date future · CVC : n'importe quels 3 chiffres

---

## 📧 Notifications automatiques

Dans votre Dashboard Stripe → **Paramètres** → **Emails clients** :
- ✅ Activez "Reçu de paiement" pour envoyer automatiquement un reçu au client

Pour des notifications à vous-même, utilisez les **Webhooks Stripe** → événement `payment_intent.succeeded`.

---

## 🔒 Sécurité
- Les données de carte ne transitent **jamais** par votre serveur
- Stripe est certifié **PCI-DSS niveau 1**
- Toutes les communications sont chiffrées **TLS 1.3**
- Les données de paiement sont stockées chez Stripe, pas chez vous
