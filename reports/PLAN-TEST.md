# documentfeecheck.com — plan de test (phase testeurs naïfs)

Écrit à la relecture du 2026-11-26. Rien n'a été lancé dans un navigateur : les sélecteurs ci-dessous sont lus dans `dist/` et dans `MiniSim.tsx`, à vérifier au premier passage (un geste qui ne change pas l'écran est une anomalie).

## Réglages
- Site : `~/Documents/GitHub/a-publier/Mottalib-10M/documentfeecheck.com`
- Port : **6517** (`npm run preview` = `astro preview --host 127.0.0.1 --port 6517`)
- `--langue=en-GB` · `--site=documentfeecheck.com` · une seule langue (anglais), pages sous `/en/`
- Commande (contrôles navigateur puis captures, sous le verrou) :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/documentfeecheck.com auto \
  ~/Documents/GitHub/a-publier/Mottalib-10M/documentfeecheck.com/reports/test-naif-2026-11-27-tour02/captures \
  --langue=en-GB --site=documentfeecheck.com \
  /en/ /en/replacement-birth-certificate/ /en/apostille/ /en/change-of-name/ /en/statutory-declaration/ /en/method/ \
  --neuf '/en/apostille-british-birth-certificate/|cliquer=[data-boutons] button:has-text("England and Wales")' \
  --neuf '/en/replacement-birth-certificate/|cliquer=[data-boutons] button:has-text("Canada")|choisir=#replacement-birth-certificate-birth-jc=5|cliquer=[data-boutons] button:has-text("Fast service")' \
  --neuf '/en/death-certificate/|cliquer=[data-boutons] button:has-text("Australia")|choisir=#death-certificate-death-ja=20|taper=#death-certificate-death-n=3'
```

## Gestes de capture
- Les choix décisifs (pays, nation du Royaume-Uni, « What you need », « Who is changing name »…) sont des **boutons** : `cliquer=[data-boutons] button:has-text("…")`. Sur l'accueil il y a deux groupes (pays, puis besoin) : le texte du bouton suffit à les distinguer.
- 2026-11-27 (correctif D de la trame) : tout champ de 5 options au plus est en boutons `[data-boutons] [data-choix=<valeur>]` (service, format, retour du coursier, Oui / Non) : `cliquer=[data-boutons] button:has-text("Fast service")`, et non plus `choisir=#…-u=2`.
- Les listes longues (plus de 5 options) sont des `<select>` d'identifiant `#<slug>-<outil>-<champ>` : province `…-jc`, État australien `…-ja`, Elles n'apparaissent qu'après le choix du pays.
- Valeurs des listes de lieux (rang dans `params.jur`) : ew 1, sc 2, ni 3, ie 4, **on 5**, qc 6, bc 7, ab 8, mb 9, sk 10, ns 11, nb 12, nl 13, pe 14, nt 15, yt 16, nu 17, nsw 18, vic 19, **qld 20**, wa 21, sa 22, tas 23, act 24, ntau 25, nz 26.
- Champs de nombre : `taper=#death-certificate-death-n=3` (copies), `taper=#apostille-apostille-n=2` (documents).
- Raccourcis sous une liste : `[data-rapide]`. Replis : `ouvrir=details` (la capture « -replis » les ouvre déjà).

## Un cas par persona (tapé après `--neuf`)

| # | Persona | Sa question | Page et gestes | Résultat attendu à l'écran |
|---|---|---|---|---|
| 1 | Cœur de cible, 45 ans : Sarah, salariée à Leeds, née en Angleterre, se marie en Espagne | « Combien pour mon acte de naissance avec apostille ? » | `/en/apostille-british-birth-certificate/` · bouton « England and Wales » · envoi laissé sur « Europe » | **£89.50** = certificat £12.50 + apostille £45 + coursier £32 ; alerte « Paper service only » |
| 2 | Pressé, 24 ans : Liam, Toronto, né en Ontario, a perdu son acte, passeport à refaire vite | « Le prix et le délai le plus court ? » | `/en/replacement-birth-certificate/` · bouton « Canada » · province 5 (Ontario) · bouton « Fast service » | **CA$55**, « 5 business days including delivery by courier » (standard : CA$25) |
| 3 | Senior méfiante, 61 ans : Margaret, Brisbane, veuve, lit l'anglais ; la banque, la caisse de retraite et le notaire demandent chacun une copie | « Combien pour 3 copies de l'acte de décès ? » | `/en/death-certificate/` · bouton « Australia » · État 20 (Queensland) · 3 copies | **A$174.30** (3 × A$58.10), « up to 10 business days » |

À dire dans la consigne : avant le site, la personne a vu un résultat Google (titre de la page + description). Les captures du cas 3 reposent sur un tarif lu à la relecture (page du Queensland mise à jour le 12-11-2026).

## À regarder en premier dans les captures
- En-tête à 1 024 px (4 rubriques + nom du site) et bandeau de consentement.
- Le résultat apparaît-il sans défiler après le dernier geste (téléphone) ?
- Les lignes « Not verified » (Nouveau-Brunswick, Yukon, Nunavut, Tasmanie, ACT, Territoire du Nord) : lisibles dans les tableaux empilés ?
- Écosse : l'alerte « Two official pages, two prices » ne doit pas être prise pour une erreur.
