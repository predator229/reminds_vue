<p align="center">
  <img src=".github/assets/banner.png" alt="reminds_vue: the first Reminds client" width="100%">
</p>

<p align="center">
  <a href="README.md">Français</a> · <b>English</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3-e84e1b?style=flat-square&logo=vuedotjs&logoColor=white&labelColor=18181b" alt="Vue 3">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3-f4f4f5?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=18181b" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/status-archived%20prototype-c2410c?style=flat-square&labelColor=18181b" alt="Archived prototype">
</p>

<h3 align="center">The very first way to reread a Messenger conversation, before Reminds.</h3>

---

## The story

In early 2025, a small PHP API (`messengerapi`) loaded a Messenger export into a database. It needed an interface to read it: this repository is that interface, written in Vue 3 in a few days.

You sign in with your e-mail address and a code received by e-mail, then the conversation shows up with its photos. The experiment was the rough draft of **Reminds** ([reminds.cybersds.fr](https://reminds.cybersds.fr)), which started over from scratch: encryption, mobile app, search, statistics, sharing.

## What it does

- **Sign-in with a code** received by e-mail.
- **Reading** the conversation, photos included.
- **Sorting** oldest first or newest first.
- **Point of view**: you pick which participant you are.
- **Search** for a message, results in a dedicated window.

## Run

```bash
yarn install
yarn serve      # development server
yarn build      # production build
```

The API address is written in `src/views/ChatPage.vue` (a machine on the local network at the time): change it to point to your own instance.

## Layout

```
src/
  views/          LoginPage, ChatPage (reading, sorting, search), Viewer
  controllers/    AuthController
  models/         MessageModel
  router/         routes
```

> Personal prototype, no longer maintained. The current tool is Reminds.

---

<p align="center">
  <a href="https://cybersds.fr"><img src=".github/assets/cybershield.png" alt="CyberShield Dev Solutions" width="44"></a><br>
  <sub>Designed and built by <a href="https://cybersds.fr"><b>CYBERSHIELD DEV SOLUTIONS</b></a> · Parakou, Benin</sub>
</p>
