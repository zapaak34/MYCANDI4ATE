# Contrats d'API — MON_CANDIDAT

> Deep scan (2026-12-08) · lecture intégrale `landing_temp/page/script.js` + `dashboard_temp/page/app.js`.
> Aucun backend dans le dépôt. Ce document décrit tous les échanges réseau réels du code.

## 1. Landing — formulaire « Participer » (seul vrai appel sortant)

| Champ | Valeur |
|-------|--------|
| Méthode | `POST` |
| URL | constante `ENDPOINT` — **vide** (`script.js:2091`) |
| En-têtes | `Content-Type: application/json` |
| Timeout | 15 000 ms via `AbortController` (`script.js:2448`) |
| Auth | aucune |
| Cible prévue | webhook n8n « Workflow C » (enregistrement + preuve de consentement) |

**Si `ENDPOINT` vide** : aucun appel, toast d'erreur « Le service d'envoi n'est pas encore configuré… » (`script.js:2437`).

### Payload exact (JSON)

```json
{
  "identite": {
    "nom": "string",
    "prenoms": "string",
    "region": "string (parmi 10 régions Cameroun)",
    "ville": "string (parmi liste par région)",
    "telephone": "string (indicatif + numéro, ex. '+237 6...')",
    "email": "string (regex basique côté client)"
  },
  "situation_electorale": {
    "vote_derniere_election": "q1: string",
    "carte_electorale": "q2: string",
    "encarte_parti": "q3: string",
    "tranche_age": "age: string"
  },
  "engagement": {
    "participation": ["q4 values"],
    "sujet_prioritaire": ["q5 values (max 3)"],
    "amelioration": "string (max 25 caractères)"
  },
  "consentement": {
    "donne": true,
    "horodatage": "ISO 8601",
    "texte": "texte de la case à cocher"
  }
}
```

**Gestion d'erreur** : `response.ok` requis, sinon exception ; `AbortError` → message « le service ne répond pas » ; autres → message générique + repli `support@moncandidat.net`. Bouton remis à l'état initial dans `finally`.

## 2. Landing — newsletter (aucun appel réseau)

`script.js:2506-2535` : validation e-mail client, puis affichage local d'un message de succès. **Rien n'est envoyé** — le message affiché est purement cosmétique.

## 3. Landing — soutien (liens externes, pas d'API)

`SUPPORT_CONFIG` (`script.js:1974`) : coordonnées Orange Money / MTN / PayPal / banque + lien `https://wa.me/<numéro>?text=<message>`. Aucune requête vers le backend du projet.

## 4. Landing — actualités (GET images externes)

`actualites.html` : 10 articles inline ; images chargées depuis `https://picsum.photos/seed/<seed>/<w>/<h>` (service tiers aléatoire). Les cards du carrousel de `landing.html` génèrent des placeholders SVG en `data:` URI (aucun réseau).

## 5. Dashboard — aucun appel réseau

`app.js` : **0 `fetch`/`XHR`**. Toutes les données sont l'objet `DEMO` en mémoire, persisté en `localStorage`. Auth, mot de passe, PIN, déconnexion : **simulés** (toasts « démonstration »).

## 6. Dépendances CDN (GET au chargement)

| Ressource | URL | Usage |
|-----------|-----|-------|
| Chart.js 4.4.1 | `cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js` | graphiques dashboard |
| Leaflet 1.9.4 | `unpkg.com/leaflet@1.9.4/dist/leaflet.js` + `leaflet.css` | carte dashboard |
| Tiles OSM | `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png` | fond de carte |
| Picsum | `https://picsum.photos/...` | images actualités |

## Travail restant _(à compléter)_

- Renseigner `ENDPOINT` (URL webhook n8n) ;
- Définir le contrat de réponse n8n (200/409/422) et la preuve de consentement côté serveur ;
- Brancher la newsletter sur un vrai endpoint (aujourd'hui factice) ;
- Prévoir SPF/DKIM/DMARC et la conservation du consentement (loi 2024/017).
