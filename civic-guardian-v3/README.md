# 🛡️ Civic Guardian

**La cura contro il teatrino politico**

Piattaforma di trasparenza civica che aiuta i cittadini italiani a prendere decisioni di voto informate attraverso il fact-checking delle promesse politiche.

![Neeeda Design System](https://img.shields.io/badge/Design%20System-Neeeda%20v4.0-F99B35)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF)

---

## 🚀 Quick Start

### Prerequisiti
- Node.js 18+
- npm o yarn

### Installazione

```bash
# Clona o scarica il progetto
cd civic-guardian

# Installa dipendenze
npm install

# Avvia in development
npm run dev
```

L'app sarà disponibile su `http://localhost:3000`

---

## 📦 Deploy su Vercel

### Opzione 1: Deploy Automatico

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Clicca "Deploy with Vercel"
2. Importa il repository
3. Vercel rileverà automaticamente Vite
4. Clicca "Deploy"

### Opzione 2: CLI Vercel

```bash
# Installa Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy in produzione
vercel --prod
```

### Opzione 3: GitHub Integration

1. Push il codice su GitHub
2. Vai su [vercel.com/new](https://vercel.com/new)
3. Importa il repository GitHub
4. Configura automaticamente (Vite detected)
5. Deploy!

---

## 🎨 Design System

Questo progetto utilizza il **Neeeda Design System v4.0**:

### Colori Brand
| Colore | Hex | Uso |
|--------|-----|-----|
| Orange | `#F99B35` | CTA primarie, accenti |
| Pink | `#FC67B2` | Accenti secondari |
| Blue | `#8B97EA` | Info, link |
| Purple | `#A78BDC` | Premium, focus |

### Gradient
```css
background: linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA);
```
⚠️ L'arancione è SEMPRE a sinistra

### Temi
- 🌙 **Dark Theme** (default)
- ☀️ **Light Theme**
- Toggle integrato in tutte le schermate

---

## 📱 Schermate

| # | Screen | Descrizione |
|---|--------|-------------|
| 1 | Splash | Logo animato, 2.5s |
| 2 | Onboarding | 4 slides SVG animate |
| 3 | Auth | Login/Register + SPID/CIE |
| 4 | Home | Dashboard principale |
| 5 | Test | Wizard affinità 5 step |
| 6 | Results | Match % con semaforo |
| 7 | Politician Detail | Promesse verificate |
| 8 | Politicians List | Cerca e filtra |
| 9 | Watcher | Community feature |
| 10 | Profile | Impostazioni utente |
| 11 | Donation | Supporto €1/€2/€5 |

---

## 🏗️ Struttura Progetto

```
civic-guardian/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # App completa (12 screens)
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles + animations
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Scripts

```bash
npm run dev      # Development server
npm run build    # Build produzione
npm run preview  # Preview build locale
```

---

## 📄 Licenza

© 2024 Neeeda - Tutti i diritti riservati

---

## 🤝 Contatti

**Neeeda** - Venture Studio
- Website: [neeeda.com](https://neeeda.com)
- Email: hello@neeeda.com

---

Made with ❤️ by Neeeda
