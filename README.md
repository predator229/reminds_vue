<p align="center">
  <img src=".github/assets/banner.png" alt="reminds_vue : le premier client de Reminds" width="100%">
</p>

<p align="center">
  <b>Français</b> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3-e84e1b?style=flat-square&logo=vuedotjs&logoColor=white&labelColor=18181b" alt="Vue 3">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3-f4f4f5?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=18181b" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/statut-prototype%20archiv%C3%A9-c2410c?style=flat-square&labelColor=18181b" alt="Prototype archivé">
</p>

<h3 align="center">La toute première façon de relire une conversation Messenger, avant Reminds.</h3>

---

## L'histoire

Début 2025, une petite API PHP (`messengerapi`) chargeait un export Messenger dans une base. Il fallait une interface pour le lire : ce dépôt est cette interface, écrite en Vue 3 en quelques jours.

On s'y connecte avec son adresse e-mail et un code reçu par e-mail, puis la conversation s'affiche avec ses photos. L'expérience a servi de brouillon à **Reminds** ([reminds.cybersds.fr](https://reminds.cybersds.fr)), qui a tout repris de zéro : chiffrement, application mobile, recherche, statistiques, partage.

## Ce qu'elle fait

- **Connexion par code** reçu par e-mail.
- **Lecture** de la conversation, photos comprises.
- **Tri** du plus ancien au plus récent ou l'inverse.
- **Choix du point de vue** : on indique quel participant on est.
- **Recherche** d'un message, résultats dans une fenêtre dédiée.

## Lancer

```bash
yarn install
yarn serve      # serveur de développement
yarn build      # version de production
```

L'adresse de l'API est écrite dans `src/views/ChatPage.vue` (une machine du réseau local à l'époque) : à adapter pour la pointer vers votre propre instance.

## Structure

```
src/
  views/          LoginPage, ChatPage (lecture, tri, recherche), Viewer
  controllers/    AuthController
  models/         MessageModel
  router/         routes
```

> Prototype personnel, plus maintenu. L'outil actuel est Reminds.

---

<p align="center">
  <a href="https://cybersds.fr"><img src=".github/assets/cybershield.png" alt="CyberShield Dev Solutions" width="44"></a><br>
  <sub>Conçu et développé par <a href="https://cybersds.fr"><b>CYBERSHIELD DEV SOLUTIONS</b></a> · Parakou, Bénin</sub>
</p>
