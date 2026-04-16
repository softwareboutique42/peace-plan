# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static landing page presenting a proposal to end the Russia-Ukraine war via a neutral buffer state and innovation hub. Deployed at `https://softwareboutique42.github.io/peace-plan/`.

## Commands

```bash
npm install       # install deps
npm run dev       # dev server at http://localhost:5173
npm run preview   # preview the static build
```

## Stack

Pure HTML5 + CSS3 + Vanilla JS for `index.html` (GitHub Pages deploy target). Vite + React available for running `peace-plan.jsx` during development.

## Architecture

Everything lives in `index.html` (single file). Structure:

1. `<head>` — SEO meta tags, OG/Twitter cards, JSON-LD structured data, Google Fonts `@import`, all CSS in one `<style>` block
2. `<body>` — 7 semantic sections in document order: Hero → The Idea → 4 Phases → The Hub → Stakeholders → Hard Problems → CTA → `<footer>`
3. `<script>` at bottom of `<body>` — two behaviors only:
   - Hero grid parallax via `scroll` event on `#hero-grid`
   - Scroll-reveal via `IntersectionObserver` on all `[data-fade]` elements

## Scroll Animation System

Elements animate in when they enter the viewport. To animate any element, add these attributes:

```html
<div data-fade data-direction="up|left|right|none" style="--delay: 0.2s;">
```

The CSS transitions `opacity` and `transform` when the JS observer adds `.visible`. No JS changes are needed when adding new animated elements.

## Design Tokens

| Token | Value |
|---|---|
| Background | `#0a0a0f` |
| Text | `#e8e6e1` |
| Teal | `#4ECDC4` |
| Gold | `#FFE66D` |
| Red | `#FF6B6B` |
| Purple | `#C4B5FD` |
| Glass card | `rgba(255,255,255,0.02)` bg · `rgba(255,255,255,0.06)` border · `backdrop-filter: blur(10px)` |

Reusable CSS classes: `.glass-card`, `.gradient-text`, `.label-mono`.

## Deploying

Deployment is automated via `.github/workflows/deploy.yml` — every push to `main` deploys automatically.

**One-time repo setup:**
1. Create `softwareboutique42/peace-plan` on GitHub and push
2. In the repo: **Settings → Pages → Source → GitHub Actions**

Only `index.html`, `robots.txt`, and `sitemap.xml` are deployed. After first deploy, submit `https://softwareboutique42.github.io/peace-plan/sitemap.xml` to Google Search Console.

## Source Reference

`peace-plan.jsx` is the original React component this page was converted from. It is not served — keep it as a content reference only.

## Design Context

### Users
Tech-savvy, intellectually curious readers — the startup and engineering community who approach hard global problems as systems design challenges. They arrive skeptical, read carefully, and leave either sharing the idea or debating it. The page must feel like it was made by someone as smart as they are.

### Brand Personality
**Three words:** Hopeful · Urgent · Bold

Voice: confident and direct, not academic. Proposes the unconventional without apologizing for it. Treats the reader as an intelligent peer.

Emotional goal: the reader should finish feeling that this idea is *serious*, *possible*, and *worth spreading*.

### Aesthetic Direction
Dark editorial meets technical precision. Delight strategy is **emotionally resonant** — every added moment should feel earned. Nothing playful; everything deliberate. Closer to how a great documentary pauses on a single frame than to how a SaaS app celebrates a click.

**Anti-references:** No confetti, no bouncing icons, no gamification.

### Design Principles
1. **Gravity earns trust.** Animations should feel like they took effort to arrive — deliberate deceleration, no snappy bounces.
2. **Let silence work.** The best delight moments create a beat — a pause, a number that counts up, a line that fades in alone.
3. **Reward reading.** Curious readers who scroll slowly and hover should discover more than passive readers.
4. **Copy is the hero.** Design should serve the words, not compete with them.
5. **Nothing for nothing.** Every added element must earn its place by deepening the emotional impact of the content near it.
