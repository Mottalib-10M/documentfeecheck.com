# Plan de pages et paramètres — Formalités, apostille, copies d'actes (UK IE CA AU NZ) — site n° 17 — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Langue : `en` seule (site anglophone 5 pays, comme companysetupcost.com et probatepoa.com).
Une page = une requête-cible mesurée = **une question et un outil qu'aucune autre page ne porte**. Chiffres : jamais dans le texte,
toujours `params-2026.json` (+ `params-2027.json` quand publié) et moteur testé. Monnaie par pays (£, €, CA$, A$, NZ$), comme companysetupcost.

## 0. La réserve de l'étude, traitée en premier

IDEES/RAPPORT : « GO sous réserve : l'éditeur peut préférer un module de vitalrecordcost.com (décision à prendre) ».
Lu le 2026-11-26 : vitalrecordcost.com est **US seul** (pages `birth-ny`, `ml-tx`…, apostille par Secretary of State,
locales `en` + `es`, USD, sources travel.state.gov). Y greffer 5 pays imposerait une 2e monnaie par pays, des
juridictions sans « State », un hreflang `en-GB/en-AU…` et un `es` vide pour ces pages ; et 10 pages sur 18 (deed poll,
stat dec, sick leave, land registry, certify documents, DVLA) n'ont rien à voir avec des « vital records ».
**Recommandation : site séparé** ; décision finale à l'éditeur. Frontière : aucune page US ici, aucune page UK/IE/CA/AU/NZ là-bas.

Frontières avec les voisins validés (aucune question en double, pas de lien, §6.5) :
- **legalcostcheck.com** : court fees, divorce cost, solicitor costs → ici seulement le prix d'une **copie** de l'ordonnance de divorce déjà prononcée (page 13), jamais le coût d'un divorce.
- **probatepoa.com** : probate, power of attorney, testament, exécuteur → aucune page succession/procuration ; l'acte de décès (page 7) s'arrête à la copie certifiée, renvoi vers rien.
- **companysetupcost.com** : changement de nom **de société**, business name → ici uniquement le nom **d'une personne**.
- **vitalrecordcost.com** : US. **Site n° 24 (casier judiciaire)** : aucune page police check.

## Compte de pages

| Bloc | Pages |
|---|---|
| Accueil (hub) + 18 pages de contenu | 19 |
| Service (method, about, editorial-policy, contact, legal-notice, privacy, cookies, widget) + 404 | 9 |
| `/embed/` (1 outil) + racine de redirection | 2 |
| **Total** | **≈ 30 / 100** |

Pas de page par État ou province : aucune requête « change of name qld » ni « birth certificate ontario » mesurée (§2.0.2). Réserve de ≈ 60 pages
**seulement après mesure KP** (ex. « change of name nsw / vic / qld », « birth certificate ontario / bc », « apostille canada »).

Personnage d'exemple unique (`params.exemple`, §9.3) : adulte né en Angleterre, vit en Angleterre, a besoin d'une copie de son acte de naissance
avec apostille pour un mariage en Espagne (pays de La Haye) ; défaut pays = UK (England & Wales). Chaque outil part de ce cas ; le pays se change
en boutons (≤ 5 : UK, IE, CA, AU, NZ), puis province/État en liste.

## Les pages

| # | Slug | Requête-cible (tranche, enchère) | La question de la page | L'outil (unique) | Paramètres (voir §Paramètres) |
|---|---|---|---|---|---|
| 0 | `/` | — (hub) | Quel document me faut-il, où, combien et en combien de temps ? | Choix pays + démarche → office compétent, frais officiels, délai, lien | tous |
| 1 | `change-of-name` | change of name (10-100 k, 3,98 €) | Combien coûte un changement de nom légal là où je suis né / vis ? | Pays + province/État + adulte/enfant + nb d'enfants → frais d'enregistrement + certificat (inclus ou non) + délai | CN-* |
| 2 | `apostille` | apostille (10-100 k, 3,05 €) | Combien coûtent N apostilles dans mon pays et en combien de temps ? | Pays (+ province CA) × nb documents × service (standard / e-Apostille / urgent) → frais + port + délai | AP-* |
| 3 | `change-name-on-driving-licence` | change name on driving licence (10-100 k, 2,01 €) | Que coûte la mise à jour du nom sur mon permis, et que dois-je joindre ? | Juridiction + nouvelle photo oui/non + permis perdu oui/non → frais (0 / photo / perte) + délai + formulaire | DL-* |
| 4 | `statutory-declaration` | statutory declaration (10-100 k, 1,89 €) | Qui peut recevoir ma déclaration et combien ça coûte ? | Juridiction + nb de pièces annexées → témoins habilités + honoraire réglementé (E&W 5 £ + 2 £/pièce ; IE 10 € + 2 €/pièce plafonné 30 €) ou « non réglementé » | SD-* |
| 5 | `statutory-declaration-form` | statutory declaration form (10-100 k, 1,34 €) | Quel formulaire dois-je utiliser ? | Pays + destinataire (administration fédérale / État / tribunal) → formulaire (Cwth vs État ; LOC021 pour deed poll E&W…) + lien officiel | SD-F* |
| 6 | `replacement-birth-certificate` | replacement birth certificate (10-100 k, 1,14 €) | Combien coûte un nouvel acte de naissance et quand l'aurai-je ? | Lieu de naissance (pays + province/État) × format × urgence → frais + date estimée de réception | BC-* |
| 7 | `death-certificate` | death certificate (10-100 k, 3,26 €) | Combien coûtent N copies certifiées d'un acte de décès ? | Lieu du décès × nb de copies × urgence → total (1re copie + copies supplémentaires, ex. GRONI 15 £ + 8 £) | BC-* (décès) |
| 8 | `marriage-certificate` | marriage certificate (10-100 k, 3,25 €) | Combien coûte une copie d'acte de mariage et laquelle demander ? | Lieu du mariage × format (court / copie certifiée) × urgence → frais + délai | BC-* (mariage) |
| 9 | `online-stat-dec` | online stat dec (1-10 k, 6,75 €) | Puis-je faire ma déclaration en ligne ou par vidéo ? | Juridiction + destinataire → oui (myGov Cwth ; VIC par lien audiovisuel) / non (NZ face à face ; UK) + étapes | SD-O* |
| 10 | `legalise-documents` | legalize documents (1-10 k, 6,69 €) | Apostille ou légalisation complète pour mon pays de destination ? | Pays d'émission × pays de destination (membre de La Haye ou non) → chaîne d'étapes (notaire → apostille ou authentification → ambassade) + frais officiels connus | AP-* + liste HCCH |
| 11 | `stat-dec-for-sick-leave` | stat dec for sick leave (1-10 k, 5,55 €) | Une stat dec suffit-elle comme preuve de mon arrêt maladie ? | (AU) Type d'emploi + accord collectif oui/non + nb de jours → ce que dit FW Act s 107 + qui peut témoigner + coût 0 / myGov | SL-* |
| 12 | `change-of-name-deed` | change of name deed (1-10 k, 4,27 €) | Deed poll enregistré ou non : lequel me faut-il ? | (UK, IE) Pays + âge + usage (passeport, banque, étranger) → voie (unenrolled / enrolled / IE High Court) + coût + délai | CN-UK*, CN-IE* |
| 13 | `copy-of-divorce-certificate` | how to get a copy of divorce certificate (1-10 k, 3,93 €) | Où et à quel prix obtenir une copie de mon divorce ? | Juridiction + numéro d'affaire connu oui/non + année → office + frais (E&W 14 £ / 89 £ par 10 ans) + délai | DV-* |
| 14 | `certified-copy-of-passport` | certified copy of passport (1-10 k, 4,20 €) | Qui peut certifier une copie de mon passeport, et pour l'étranger ? | Pays + usage (banque / étranger) → certificateurs admis ; si étranger : notaire + apostille → coût officiel | CC-*, AP-* |
| 15 | `certify-documents` | certify documents (1-10 k, 3,58 €) | Qui peut certifier une copie, gratuitement ou non ? | Juridiction + type de document → liste des personnes habilitées (VIC/Cwth, UK « good standing », IE gov.ie, NZ JP) + exclusions (acte d'état civil non certifiable par la Post Office) | CC-* |
| 16 | `name-change-certificate` | name change certificate (1-10 k, 3,39 €) | Comment obtenir (ou remplacer) mon certificat de changement de nom ? | État/province/pays → office + prix du certificat (inclus à l'enregistrement ou à part) + délai | CN-C* |
| 17 | `change-name-on-land-registry` | change name on land registry (1-10 k, 3,34 €) | Que dois-je envoyer au Land Registry et combien ça coûte ? | (E&W, Écosse, NI) Motif (mariage, deed poll, genre) → formulaire (AP1 / CNG), pièces, frais 0, copie du registre facultative | LR-* |
| 18 | `apostille-british-birth-certificate` | apostille british birth certificate (1-10 k, 2,93 €) | Combien me coûte au total un acte de naissance britannique apostillé ? | Nation (E&W / Écosse / NI) × urgence × retour (UK / Europe / monde) → copie certifiée + apostille papier (pas d'e-Apostille pour un acte) + coursier = total et délai | BC-UK*, AP-UK* |

Pages 1 et 12 : 1 = comparaison 5 pays (registres) ; 12 = choix de la voie deed poll UK/IE. Pages 14 et 15 : 14 = passeport, avec la voie
« pour l'étranger » ; 15 = qui certifie, tous documents. Pages 2, 10, 18 : 2 = prix/délai de l'apostille ; 10 = quelle voie selon la destination ;
18 = total acte + apostille UK. Pages 4, 5, 9, 11 : témoin et prix / formulaire / en ligne / arrêt maladie.

## Paramètres sourcés (lus le 2026-11-26)

Le détail complet (citation exacte, URL, statut) est dans `sources-uk-ie.md` (56 lignes : 50 lu, 2 extrait, 4 non lu),
`sources-ca.md` (96 : 78 lu, 10 extrait, 8 non lu), `sources-au-nz.md` (71 : 51 lu, 8 extrait, 12 non lu). Ci-dessous, les valeurs que les outils utilisent.
Aucune valeur 2027 publiée nulle part (QC : grille « in effect until March 31, 2027 » ; DFAT indexé chaque 1er janvier ; AU États au 1er juillet).

### AP — apostille
| Juridiction | Valeur 2026 | Délai | Source | Statut |
|---|---|---|---|---|
| UK FCDO papier / e-Apostille / Next-Day (entreprises) / Restricted Urgent | £45 / £35 / £40 / £100 ; coursier £6 UK, £32 Europe, £42 monde | ≈ 25 j ouvrés / 2 j | https://www.gov.uk/get-document-legalised | lu |
| UK : pas d'e-Apostille pour un acte de naissance/mariage/décès | — | — | gov.uk (relevé SERP) | extrait — à relire |
| IE DFA | €40 par tampon, retour postal inclus | 3-7 j ouvrés poste ; 30 min sur place | https://www.ireland.ie/en/dfa/overseas-travel/consular-services/authenticating-apostilles/ | lu |
| CA fédéral (GAC : fédéral + MB NB NL NT NS NU PE YT) | gratuit | 25 j ouvrés + 5-10 poste | https://international.canada.ca/en/global-affairs/services/document-authentication | lu |
| CA ON / BC / AB / SK / QC | 16 $ (notarié) ou 32 $ / 20 $ / 25 $ / 50 $ / 66,50 $ | 15 j / 2-4 sem. / 7-10 j / 4-7 j / variable | ontario.ca/page/authenticate-document-use-outside-canada ; gov.bc.ca ; alberta.ca/document-authentication-other-jurisdictions-countries ; saskatchewan.ca ; quebec.ca/en/justice-and-civil-status/services/apostille/applying | lu |
| AU DFAT apostille / authentification | A$105 / A$105 (depuis le 1-1-2026) | non publié | Formulaire DFAT DLRF 1225 (copie officielle netherlands.embassy.gov.au) | lu ; délai extrait |
| NZ DIA apostille / authentification / urgent | NZ$37 / NZ$74 / +NZ$120 (≤ 5 docs) | 15 j ouvrés / 5 j | govt.nz (formulaire de demande DIA) | lu |

### BC — copies d'actes (naissance, mariage, décès)
| Juridiction | Valeur 2026 | Délai | Statut |
|---|---|---|---|
| E&W GRO | £12,50 ; prioritaire £38,50 ; +£3,50 sans référence d'index | 4 j / lendemain | lu (gov.uk/order-copy-birth-death-marriage-certificate) |
| Écosse | NRS £15 (+£10/copie) contre ScotlandsPeople £12 (+£10) | 15 j ouvrés | lu, **contradiction à trancher** |
| NI GRONI | £15 ; copie supplémentaire £8 ; prioritaire £20 | 5 j ouvrés / jour même | lu (nidirect) |
| IE GRO | €20 ; copie non certifiée €5 ; authentification +€10 | non chiffré | lu (gov.ie + S.I. 552/2020) |
| CA | ON 25 $ (long 35 $, premium 55-65 $), mariage/décès 15 $ ; BC 27 $ (60 $ messagerie) ; AB 20 $ + frais d'agent ; QC 38,50 $ / 46,75 $ / 75 $ accéléré ; MB 30 $ ; NS 33 $ / 39,90 $ ; PE 25-50 $ ; NL 35 $ (30 $ en ligne) ; NT 26 $ / 38 $ | variable | lu (PE « reformulé ») ; SK, NB, YT, NU **extrait/non lu** |
| AU | NSW $70 / $105 ; VIC $59.10 ; QLD $58.10 (+$34.45) ; WA $60 (+$44) ; SA $72 (+$50) | variable | lu ; TAS $60.76, ACT $53 **extrait** ; NT **non lu** ; mariage/décès QLD, SA, WA mariage **non lu** |
| NZ | NZ$35 (naissance, mariage, décès) | 8 j ouvrés | lu |

### CN — changement de nom
| Juridiction | Valeur 2026 | Statut |
|---|---|---|
| E&W deed poll enrôlé / non enrôlé | £53,05 / aucun frais public (2 témoins majeurs) | lu (gratuité « non écrite ») |
| Écosse NRS / NI (deed poll £81 + GRONI £35, +£16 par membre, certificat +£15) | £40 (+£10 par membre) | lu |
| IE deed poll adulte / mineur | €60 droit de timbre / €60 + €20 ; 8-10 sem. | lu (courts.ie) |
| CA adulte | ON 137 $ ; BC 137 $ ; AB 120 $ + agent ; QC 164 $ ; MB 120,07 $ ; NS 165,70 $ ; NL 135 $ ; NT 159 $ ; PE 100 $ | lu ; SK, NU **non lu** ; NB, YT **extrait** |
| AU adulte | NSW $203 (+$70 certificat) ; VIC $148.60 (certificat inclus) ; QLD $220 (inclus) ; WA $206 (+$60) ; SA $322 (inclus) | lu ; TAS $237.16, ACT $152 **extrait** ; NT $148 **extrait, probablement périmé** |
| NZ adulte / enfant < 2 ans | NZ$180 / NZ$58 ; certificat non inclus ; 22 j ouvrés | lu |

### SD / SL — déclarations
| Paramètre | Valeur | Statut |
|---|---|---|
| E&W commissioner for oaths | £5 par déclaration, £2 par pièce (SI 1993/2297, version d'origine seule en ligne) | lu |
| Qui reçoit (UK, s. 18 Statutory Declarations Act 1835) ; IE (s. 1 Act 1938) | JP, notaire, officier habilité / notaire, commissioner, peace commissioner | lu |
| IE commissioner | €10 + €2 par pièce, plafond €30 | lu (date d'effet non visible) |
| NI greffe | £49 | lu |
| AU Cwth : myGov digital stat dec ; témoins (Schedule 1, 17 professions + catégories) ; vidéo admise | — | lu (legislation.gov.au) ; ag.gov.au **non lu** (inaccessible) |
| VIC : déclaration par lien audiovisuel | admise | lu ; autres États **non lu** |
| NZ : face à face seulement ; JP, solicitor/notaire, registrar, député | — | lu (govt.nz) ; texte de loi **non lu (403)** |
| FW Act s 107 : preuve « that would satisfy a reasonable person » | — | lu ; fairwork.gov.au **non lu** |
| CA commissaires : avocats de plein droit (ON, BC, AB) ; honoraires non réglementés | — | lu |

### DL / LR / DV / CC
| Paramètre | Valeur | Statut |
|---|---|---|
| DVLA (GB) | gratuit ; £17 nouvelle photo ; £20 permis perdu | lu |
| DVA (NI) | gratuit ; DL1 par courrier ; 10 j ouvrés | lu |
| NDLS (IE) | €0 | **extrait** (403) |
| NZTA | NZ$26.30 | lu, page d'août 2024 — à relire |
| NSW / QLD | aucun tarif affiché / frais seulement si permis non rendu | lu |
| VIC, ON, QC, BC (ICBC 15 $ ou 17 $) | — | **non lu / extrait** |
| HMLR (E&W) AP1 | gratuit, joindre copie officielle ; copie du registre £3 | lu (guide du 23-11-2026) |
| Registers of Scotland | gratuit | extrait (SERP) |
| Divorce E&W / NI / IE / ON / BC / QC | £14 (£89 recherche par 10 ans) / £17 (£15 en ligne) / €15 / 25 $ / 40 $ (50 $ poste) / 3,85 $ par page | lu |
| Divorce Écosse, AB, AU (FCFCOA), NZ | montant non publié / 40 $ extrait / non lu / aucun tarif de copie publié | à relire |
| Copie certifiée UK : « good standing », jamais un proche ; prix libre | — | lu (gov.uk/certifying-a-document) |
| Post Office : dès £12,75, ne certifie pas les actes d'état civil | — | extrait (SERP) — à relire avant citation |
| NZ : notaire obligatoire avant apostille (pas un JP) | — | lu |

## À relire avant de coder (liste de la factory)
1. Écosse : £15 (NRS) ou £12 (ScotlandsPeople) — commande test ou page de tarifs NRS.
2. TAS, ACT, NT (BDM) ; SK, NB, YT, NU (vital statistics) : sites bloqués aux robots → lecture dans Chrome.
3. ag.gov.au, fairwork.gov.au, fcfcoa.gov.au, dfat.gov.au (délai) : délais dépassés → relire.
4. Permis : VicRoads, ON, QC, ICBC, NZTA (page 2024).
5. Copie PDF GRO, honoraire commissioner NI, PE à recopier mot pour mot.
6. « Pas d'e-Apostille pour un acte d'état civil » (page 18) : lu seulement en extrait.
Tant qu'une valeur n'est pas « lu », l'outil affiche « montant non publié par l'office — voir le lien » au lieu d'un chiffre.
