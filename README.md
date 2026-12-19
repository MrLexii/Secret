# KDOS

> 10 étapes. Une destination. Une surprise.

**KDOS** est un projet personnel et confidentiel prenant la forme d'une enquête interactive répartie en plusieurs étapes.

À chaque occasion spéciale (Noël, anniversaire...), une nouvelle carte est remise à son destinataire. Chaque carte contient un QR code permettant d'accéder à une nouvelle étape de l'expérience numérique.

L'objectif : découvrir progressivement une destination et une expérience encore inconnues.

## 🎯 Concept

Le projet repose sur un système de 10 étapes :

- Un petit classeur physique permettant de conserver les différentes cartes.
- Des cartes au format A4, conçues comme des cartes postales.
- Un QR code unique pour chaque étape.
- Une page web dédiée à chaque indice.
- Une révélation finale lors de la dernière étape.

Chaque étape apporte un nouvel élément sans dévoiler immédiatement la finalité du projet.

## 🗂️ Progression

| Étape | Indice | Statut |
|:---:|---|:---:|
| 01 | 🌍 La planète | 🔒 |
| 02 | ⏳ Le temps | 🔒 |
| 03 | 🌀 Le chemin | 🔒 |
| 04 | 📄 L'origami | 🔒 |
| 05 | 🚪 La porte | 🔒 |
| 06 | 🌊 L'horizon | 🔒 |
| 07 | 🕰️ Le rendez-vous | 🔒 |
| 08 | 📷 La photographie | 🔒 |
| 09 | ✉️ La dernière pièce | 🔒 |
| 10 | 🎟️ La révélation | 🔒 |

*Les indices sont volontairement conservés sous forme de symboles afin de préserver le mystère.*

## 🛠️ Technologies

- **Angular** — Framework frontend
- **TypeScript** — Logique applicative
- **HTML / SCSS** — Structure et styles
- **GitHub Pages** — Hébergement et publication

## 🚀 Installation et développement

### Prérequis

- Node.js
- npm
- Angular CLI

### Installation

```bash
git clone <repository-url>
cd <project-folder>
npm install
```

### Serveur de développement

```bash
ng serve
```

L'application est accessible à l'adresse :

```text
http://localhost:4200
```

Push et Pull :

```text
git add *
git commit -m "[FIX] Description du changement"
git push
ng deploy --base-href=/Secret/
```

### Build de production

```bash
ng build --configuration production
```

Les fichiers générés sont disponibles dans le dossier de sortie Angular (`dist/`).

## 🌐 Publication

Le projet est publié via **GitHub Pages**.

L'application est accessible depuis une URL GitHub Pages, utilisée comme destination des QR codes présents sur les différentes cartes.

Attention à configurer correctement le `base-href` Angular en fonction du nom du dépôt lors du déploiement.

## 📱 QR Codes

Chaque étape dispose de sa propre URL.

Exemple de structure :

```text
/mission/01
/mission/02
/mission/03
...
/mission/10
```

Les QR codes imprimés sur les cartes renvoient directement vers la page correspondante.

Les anciennes étapes restent consultables afin de permettre au destinataire de retrouver l'ensemble des indices découverts.

## 🔒 Confidentialité

Ce projet est une expérience personnelle destinée à un seul destinataire.

Le dépôt et le site ne doivent pas être considérés comme privés ou sécurisés simplement parce que leur URL est peu connue.

Les URL peuvent être partagées et les pages peuvent être découvertes sans QR code. Aucun secret sensible ou information personnelle ne doit donc être stocké dans le code source.

## 📌 État du projet

**En cours de développement.**

Les différentes étapes, animations et contenus seront intégrés progressivement jusqu'à la révélation finale.

---
**KDOS — PERSONAL PROJECT**