# PressFlow AI: App Store for the Print Industry

**Live demo:** [pressflow-ai-site.vercel.app](https://pressflow-ai-site.vercel.app) · ask the chat widget something like "I need help with ink costs"

A marketing site and app catalogue for AI tools aimed at printers and packaging converters: product pages, an expert directory, and a chat assistant that recommends the right app or expert, or captures a lead when nothing fits.

> Showcase build. Every app, expert and testimonial is invented. In production the catalogue, leads and chat run on a .NET API with an LLM intent classifier; here the catalogue is static and a keyword matcher in `services/apiService.ts` stands in for the classifier.

## What it does

- **Catalogue**: eight apps (imposition, inventory, proofing, ink optimisation, quoting, plates, compliance) with features, pricing and screenshots.
- **Chat assistant**: classifies a question as *recommend app*, *recommend expert* or *custom solution*, and opens a lead form for the last.
- **Admin dashboard** for apps, experts and leads (backed by the private API).

## Stack (this repo)

React · Vite · TypeScript · Tailwind CSS · React Router

## Run locally

```bash
npm install
npm run dev
```

---

Built by [Jatin Chourasiya](https://jatinchourasiya.com).
