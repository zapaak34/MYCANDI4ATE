# Rapport de validation PRD — MON_CANDIDAT

> Workflow : `bmad-validate-prd` (exécution autonome) · Date : 2026-12-08
> PRD validé : `Docs/prd.md` (231 lignes) · Statut global : **PASS avec réserves** (utilisable pour l'architecture)

## 1. Synthèse

| Contrôle | Résultat | Sévérité |
|---|---|---|
| Format BMAD (sections, tables, IDs) | PASS | — |
| Densité / absence de bavardage | PASS | — |
| Couverture du brief | PASS (F1–F10, NF1–NF9, A1–A4 présents) | — |
| Mesurabilité | PASS partiel | Moyenne |
| Traçabilité source | PASS (réf. [S], F/NF/A/C) | — |
| Fuite d'implémentation | PASS partiel | Faible |
| Conformité domaine (politique/Cameroun/loi 2024/017) | PASS (⚠️ points juridiques marqués) | — |
| Type de projet (`web`) | PASS | — |
| Critères SMART | PASS partiel | Moyenne |
| Qualité holistique | PASS | — |
| Complétude | PASS partiel | Moyenne |

**Verdict :** PRD de très bonne qualité, sourcé et honnête sur ses manques. Bloquants réels concentrés dans les champs **« À compléter »** et les ambiguïtés **A-1…A-13**, qui relèvent d'arbitrages client/juridique, non du rédacteur.

## 2. Constats détaillés

### 2.1 Mesurabilité (Moyenne)
- Objectifs O1–O4 sans cibles chiffrées ; KPI « À compléter » (§2).
- **F8** : « quelques centaines de Ko » sans cible numérique → non testable tel quel (A-3).
- **NF3** disponibilité et **NF1** budgets performance : cibles À compléter.
- Acceptation A1 « moins de 3 actions » ambigüe (A-2).
- Les exigences F1–F10 et A1–A4 ont sinon une **vérification** associée.

### 2.2 Traçabilité (PASS)
- Chaque exigence référence sa section source ; légende claire (`[Source]`, `À compléter`, ⚖️).
- Identifiants stables F/NF/A/C/O/SM/M.
- Aucune exigence inventée ; les maquettes ne servent qu'à la formulation.

### 2.3 Fuite d'implémentation (Faible)
- Renvoi « modèle de données : voir `architecture.md` §5 » (§5.1) : acceptable (cross-réf documentaire), pas une décision technique figée.
- La plateforme (WordPress/statique/hébergé) reste **explicitement non tranchée** (A-10, T-1) → bon niveau PRD.

### 2.4 Conformité domaine (PASS)
- Loi n° 2024/017, consentement, données sensibles (opinions politiques), transferts hors territoire : couverts (C4, NF4, NF5).
- Points à valider juriste correctement marqués ⚖️ (financement, silence électoral, publicité Meta/TikTok).
- Rappel anti-désinformation / anti-bots présent (C1, C2, §3.2).

### 2.5 Type de projet `web` (PASS)
- Périmètre site + n8n + prototype maquettes cohérent avec un produit web ; app mobile limitée à des maquettes (M1–M8), livraison PWA/native non tranchée (A-11).

### 2.6 Complétude (Moyenne)
- Champs « À compléter » : budgets performance/dispo, KPI, hébergement (NF4), e-mailing (NF9), mesure d'audience (NF8), règles publicité Cameroun, conditions WhatsApp Business, plateforme site (A-10), livraison app (A-11).
- Ambiguïtés A-1…A-13 ouvertes (hébergement, « 3 actions », page Presse, F9, bénévolat, agenda/débats, palette, modules dashboard à haut risque, rétroplanning).

## 3. Risques classés

| # | Risque | Impact | Recommandation |
|---|---|---|---|
| R1 | T-1 (plateforme) non tranché | Bloque architecture | Trancher en `bmad-create-architecture` (fait dans ce cycle) |
| R2 | Hébergement / loi 2024/017 (A-1, NF4) | Juridique + coût | Décision documentée + avis juriste |
| R3 | Cibles perf/dispo/KPI absentes (A-3) | Non testabilité | Fixer avant mise en prod |
| R4 | A-9 modules dashboard à haut risque | Conformité données sensibles | **Exclus du périmètre** (déjà noté dans le PRD) |
| R5 | E-mailing/mesure non choisis (NF8/NF9) | Bloque F3 | Trancher en architecture/ops |
| R6 | A6 bénévolat non spécifié | Périmètre flou | Clarifier champs F4 ou story dédiée |

## 4. Décision de passage

Le PRD est **suffisant pour démarrer l'architecture**. Les manques sont majoritairement des **paramètres opérationnels/juridiques** qui peuvent être décidés pendant ou après l'architecture, sans contredire les exigences fonctionnelles.

**Recommandation :** poursuivre vers `bmad-create-architecture`, en consignant R1/R2/R5 comme décisions à trancher, et R3/R4/R6 comme risques suivis.
