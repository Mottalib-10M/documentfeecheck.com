# documentfeecheck.com — rapport de construction (site n° 17, vague « tous les sites d'abord », 2026-11-26)

Formalités, apostille, copies d'actes : UK, IE, CA, AU, NZ, anglais seul. Aucune page États-Unis, aucun lien vers le portefeuille.

## État exact
- Généré par `new-site.py` depuis `_trame/_cfg-documentfeecheck.com.json` (domaine vierge, clé IndexNow créée, ligne du registre présente : `documentfeecheck.com gb DF`, l. 333).
- **31 fichiers HTML** : accueil + 18 pages de contenu (toutes celles du plan) + 8 pages de service + 404 + `/embed/document-fee-finder/` + racine de redirection. 21 pages indexables.
- `npm run build` : sans erreur. `npx vitest run` : **130 tests verts** (5 fichiers). `npm run check:statique` : **EXIT 0** (journal `reports/documentfeecheck.com-check-statique-2026-11-26.log`) : check-seo 0, check-unique 0, check-trame 0, check-liens 0, check-simulateurs 0 défaut, check-portefeuille 0, check-cookies 0, check-droits 0, check-regles 0, check-motcle 0 ; check-sources : 111 sources, 0 morte, 14 bloquées aux robots (403, à ouvrir à la main), 0 à 3 injoignables selon le passage (dernier passage : 3, dont hss.gov.nt.ca en 504 ; les mêmes URL répondaient au passage précédent).
- `git init` + commit local. Aucun remote, aucun push, aucun déploiement, aucun achat.
- Non faits (reportés par le brief) : `check:navigateur`, captures, testeurs naïfs, Keyword Planner page par page (volume par page : **non mesuré**).

## Ce que le site contient
- Un outil par page (19 specs dans `src/lib/mini-specs.ts`, composant `MiniSim` de la trame), une question par page, aucun mini en doublon.
- Pays en 5 boutons, jamais réglé d'avance ; nation / province / État ensuite (26 juridictions). Mémoire `dfc-pays`, `dfc-uk`, `dfc-ca`, `dfc-au`.
- Cinq monnaies sans conversion : `money()` du moteur (£, €, CA$, A$, NZ$), même méthode que les sites voisins.
- Personnage d'exemple unique (`params.exemple`) : adulte né en Angleterre, acte de naissance + apostille pour un mariage en Espagne : £12,50 + £45 + £32 = £89,50.
- Texte de fond replié (`Fond`, titre distinct du repli du résumé) ; citations de loi dans « Sources » de l'outil.
- Charte §10.5 : couleurs du Royaume-Uni (marine #012169, rouge #C8102E), en-tête et pied pleins, bandeau héros. L'accent vert du `_cfg` de préparation (#1B4D3E) a été remplacé par le marine (site, `_cfg`, manifeste, OG).
- Icône propre plein cadre (coche blanche, coin rouge, fond marine), copiée dans `_trame/icones-propres/documentfeecheck.com.svg`.

## Paramètres : ce qui est lu, ce qui ne l'est pas
Tout est dans `src/data/params-2026.json` (94 sources lues, avec URL). Aucune valeur 2027 : aucune n'est publiée.

Relu par moi le 2026-11-26 sur la source officielle :
- **Écosse** : nrscotland.gov.uk (page mise à jour le 16-11-2026) : £15 la 1re copie, £10 ensuite. scotlandspeople.gov.uk : £12, £10 ensuite. Les deux pages sont officielles et se contredisent : le site calcule avec la page datée (NRS £15) et affiche l'autre chiffre à côté, avec les deux sources (outil, tableaux, page méthode).
- **e-Apostille** : gov.uk/get-document-legalised exclut bien les actes de naissance, décès, mariage, partenariat civil, adoption et tout document du GRO. Lu.
- **HM Land Registry** : copie du registre de titre **£7** (le plan disait £3). Changement de nom gratuit, AP1 cases 1 à 7 et 15.
- **Île-du-Prince-Édouard** : grille recopiée mot pour mot (publiée le 16-12-2024).
- **Australie-Méridionale, décès** : $72, priorité +$50 (page du 14-10-2026).
- **HCCH** : 130 parties ; Espagne depuis le 25-09-1978 ; Canada depuis le 11-01-2024.

Non lus (aucun chiffre affiché : « Not verified » + lien vers l'office) :
- Actes : SK, NB, YT, NU ; TAS, ACT, NT ; mariage QLD, WA, SA ; décès QLD.
- Changement de nom : SK, NB, YT, NU, TAS, ACT, NT.
- Permis : NDLS (IE). VicRoads, ON, QC, ICBC : absents de l'outil.
- Registre foncier : Registers of Scotland, Land & Property Services (NI).
- Divorce : FCFCOA (AU) ; Alberta absent de l'outil.
- ag.gov.au, fairwork.gov.au (délai dépassé à chaque essai) : les pages « stat dec » ne disent que ce que disent les lois lues (Statutory Declarations Act 1959, Regulations 2023, Fair Work Act s 107).
- Post Office (certification £12,75) : 403, non cité.

Affichés « Not published » (l'office ne donne pas de montant sur la page lue) : permis NSW, QLD, Alberta ; copie d'une Dissolution Order en NZ ; certificat de changement de nom en ON, MB, NL, SA.

À relire avant la mise en ligne (valeurs lues mais fragiles) :
- Honoraire du commissioner for oaths E&W (SI 1993/2297, version d'origine seule) et IE (barème sans date d'effet).
- NZTA NZ$26.30 (page d'août 2024). TNO : grille du 1-4-2025.
- Divorce Écosse : £15 = prix NRS d'un certificat ; la page des tribunaux dit seulement « a fee will be payable ».
- NI : priorité £20 + copies supplémentaires à £8 (l'outil prévient que c'est une hypothèse).
- DFAT A$105 : lu sur le formulaire officiel hébergé par l'ambassade à La Haye (dfat.gov.au inaccessible) ; indexation au 1-1-2027.
- Faits de droit tirés de la loi et non des tableaux de préparation : final order depuis avril 2022 (E&W), notification « as soon as practicable » (FW Act s 107), salariés occasionnels sans congé payé (NES), fausse déclaration = infraction.
- Les 14 URL en 403 pour les robots : à ouvrir dans un navigateur.

## Ce qui reste
1. Phase de test : `check:navigateur` (en-tête à 1 024 px, contraste, premier écran, saisie), captures, 3 testeurs naïfs.
2. Volume page par page au Keyword Planner (non mesuré) ; SERP à refaire dans Chrome géolocalisé.
3. Lecture dans Chrome des offices bloqués (liste ci-dessus), puis remplir `params-2026.json` et retirer la clé `unread`.
4. Trancher l'Écosse quand les deux pages s'accordent (ou commande test).
5. Identité légale : `legalForm`, SIREN, téléphone vides (convention du portefeuille) ; GA4 / Clarity non posés.

## Écarts assumés
- 7 listes courtes décisives passées en boutons sans valeur d'avance (`choisir`) ; 1 avertissement de `check-simulateurs` reste (`ukbirth-r`, destination du retour) : c'est une valeur du personnage d'exemple (l'Espagne, donc « Europe »), gardée exprès.
- Deux libellés au lieu d'un pour une valeur absente : « Not verified » (page de l'office non lue par nous) et « Not published » (l'office ne publie pas le montant). Le brief donnait une seule formule ; la distinguer évite d'écrire qu'un office ne publie pas un tarif qu'il publie.
- Pas de liste des pays de La Haye dans le site : le lecteur répond oui / non, avec le lien vers la table HCCH.

## Défauts de factory rencontrés
1. `_template/src/components/Sources.astro` (l. 38 et 42 du gabarit) : la regex `/^\d{4}-\d{2}-\d{2}$/` écrite dans le gabarit fait échouer `astro build` (« Duplicate flag "m" in regular expression », Sources.astro:66) dès qu'une page importe le composant. Corrigé dans le site (date calculée dans le frontmatter). Les sites qui n'importent pas `Sources.astro` ne le voient pas.
2. `_template/scripts/gen-legal-pages.py` : sans `GA4_ID`, il dit « pages en place laissées telles quelles » alors qu'un site neuf n'a ni `privacy.astro` ni `cookies.astro` ; il faut `--force`.
3. `new-site.py` ne crée aucune page (`src/pages/<langue>/`), ni `routes.ts`, `nav.ts`, `ui.ts`, `engine/params.ts` : `BaseLayout` et `PageLayout` les importent, le site généré ne compile pas tel quel.
4. `new-site.py` inscrit `documentfeecheck.com gb DF` au registre ; le §19.1 attend `<domaine> <pays> propre` une fois l'icône dessinée, et le brief interdit d'éditer le registre à la main : ligne à mettre à jour par l'éditeur.
5. `MiniSim` : une liste courte réglée d'avance ne peut pas s'afficher en boutons sans perdre sa valeur d'exemple (`enBoutons` exige `choisir`).
6. `check-sources.mjs` : 0 à 3 « injoignables » d'un passage à l'autre sur les mêmes URL (pas de nouvel essai).
7. Le plan de préparation donnait £3 pour la copie du registre foncier ; la page officielle dit £7.

## Relecture du 2026-11-26 (avant la phase de test)

Build sans erreur (30 pages), vitest 130 verts, `check:statique` EXIT 0 (journal `reports/documentfeecheck.com-check-statique-2026-11-26-relecture.log` ; check-sources : 118 sources, 0 morte, 4 injoignables, 14 bloquées aux robots). Plan de test : `reports/PLAN-TEST.md`. Aucun navigateur lancé.

### Confirmé sur la source officielle (lu le 2026-11-26)
- **Irlande du Nord** (nidirect.gov.uk/articles/ordering-life-event-certificates) : « One certificate … £15.00 », « additional copies cost £8.00 each », « Priority certificate (certificate fee plus priority fee) £20.00 » : £20 est bien un prix total, plus une hypothèse. Le prix d'une copie supplémentaire en priorité n'est pas écrit (l'outil le dit déjà).
- **Commissioners for oaths, E&W** (legislation.gov.uk/uksi/1993/2297) : £5.00 par personne, £2.00 par pièce ; « currently only available in its original format ». La loi qui fait d'un solicitor un commissioner : Legal Services Act 2007, s 183 (lue) ; l'article 81 du Solicitors Act 1974 est abrogé depuis 2010.
- **Commissioners for oaths, IE** (docx de supremecourt.ie) : €10, €2 par pièce, « not exceeding for all exhibits €30 » ; pas de date d'effet.
- **NZ permis** (govt.nz, page du 15-08-2024) : « It costs $26.30 for a replacement photo driver licence. » Les pages nzta.govt.nz reviennent vides : pas de seconde confirmation.
- **DFAT** : formulaire DLRF 1225 « effective 1 January 2026 » (PDF lu en entier) : Apostille A$105, Authentication A$105, « Fees are adjusted annually in line with the CPI on 1 January each year ». smartraveller.gov.au et dfat.gov.au : délai dépassé.
- **Final order, avril 2022** : SI 2022/283, « The Divorce, Dissolution and Separation Act 2020 comes into force on 6th April 2022 ».
- **Fair Work Act 2009** (compilation du 7-07-2026, legislation.gov.au) : s 95 « This Subdivision applies to employees, other than casual employees » ; s 107(2)(a) « as soon as practicable (which may be a time after the leave has started) » ; s 107(3) « evidence that would satisfy a reasonable person » ; s 107(5) awards et accords.
- **Statutory Declarations Act 1959** (compilation du 1-01-2024) : s 11 « A person must not intentionally make a false statement in a statutory declaration », 4 ans ; Amendment Act 2023 en vigueur le 1-01-2024 ; Regulations 2023 : 17 professions + 40 catégories, « at least 2 documents ».
- **Loi de 1835**, s 18 : « any justice of the peace, notary public, or other officer now by law authorized to administer an oath » ; fausse déclaration : Perjury Act 1911 s 5 (E&W), Statutory Declarations Act 1938 s 6 (IE), lus.
- **Écosse** : nrscotland.gov.uk (16-11-2026) £15 / £10 ; scotlandspeople.gov.uk « A certificate costs £12 ». La contradiction demeure ; la page NRS renvoie les commandes en ligne vers ScotlandsPeople.
- Ontario, mariage : « may take up to 8 weeks after your marriage is registered » (lu).

### Corrigé ou rempli selon la source
- **Saskatchewan, actes** (ehealthsask.ca, 3 pages) : naissance $35 (court), $40 (long) ; mariage et décès $35, copie de l'enregistrement $55 ; aucun délai, aucun service rapide publié.
- **Queensland** : mariage et décès $58.10, urgent +$34.45, 10 jours ouvrés / 2 jours (pages du 12-11-2026).
- **Australie-Occidentale, mariage** : $60, priorité +$44 (wa.gov.au/service/justice/civil-law/marriages, 18-09-2026).
- **Australie-Méridionale, mariage** : $72, priorité +$50 (page « marriage-or-relationship », 25-11-2026).
- Textes des pages mis d'accord avec ces lectures (accueil, naissance, mariage, décès, changement de nom, méthode) ; 7 sources ajoutées, 3 entrées `unread` retirées ; tests du moteur mis à jour.
- Divorce en Écosse : la page des tribunaux renvoie vers ScotlandsPeople (£12) ; le site garde £15 (NRS) et affiche maintenant les deux.
- « Not verified » : la raison affichée ne dit plus seulement « refused automated reading » (faux pour deux offices lus sans montant) mais « blocked, timed out or gave no amount ».

### Retiré
- « though solicitors charge these amounts in practice » (aucune source) ; « in practice any solicitor » devient « usually a solicitor ».
- « Australian registries raise their fees on 1 July each year » et « 1 April for several Canadian provinces » : généralisations ; seuls NSW, Victoria et le Québec sont nommés.

### Restés illisibles (toujours « Not verified », aucun chiffre)
- 403 : Nouveau-Brunswick, Yukon, Nunavut, Tasmanie, ACT, Territoire du Nord, ndls.ie, ros.gov.uk.
- Délai dépassé : fcfcoa.gov.au, ag.gov.au, fairwork.gov.au.
- Saskatchewan, changement de nom : page lue, aucun tarif (« Call eHealth … fees »).
- NI, registre foncier : finance-ni.gov.uk lue, rien sur le changement de nom.
- **HCCH** (130 parties, Espagne 1978, Canada 2024) : lu à la construction, injoignable à la relecture (délai dépassé, 3 essais). Laissé tel quel : à confirmer dans un navigateur.

### Lecture du HTML (accueil + 7 pages) : défauts corrigés
- Sigles jamais développés : FCDO, DFAT, DVLA, DVA écrits en toutes lettres à leur première mention et dans les noms d'office des outils ; « HCCH list » remplacé par « official list of member countries » ; « GRO index reference » explicité dans le libellé.
- Dates des sources à l'américaine (« November 26, 2026 ») alors que les pages écrivent « 26 November 2026 » : `Sources.astro` et le pied utilisent `LOCALE_TAG`.
- Aucun reste d'un autre site, aucun lien vers le portefeuille ; les États-Unis n'apparaissent que dans les mentions légales (hébergeur) et la phrase « It does not cover the United States ».

### À relire par un humain
- Les 8 offices en 403 et les 3 sites fédéraux australiens, dans un navigateur.
- HCCH ; nzta.govt.nz (NZ$26.30 daté de 2024) ; version consolidée de l'Order de 1993.
- Écosse : quel prix le panier applique.
- Les temps écrits dans les phrases (« 25 working days », « 8 to 10 weeks »…) répètent les chaînes `time` des paramètres : s'ils changent, les deux sont à corriger.

### Défauts de factory nouveaux
8. `LANG_TAGS.en = "en"` sert à la fois à `hreflang` et aux dates : un site britannique date ses sources à l'américaine (`Sources.astro` l. 30, `BaseLayout.astro` l. 201). `LOCALE_TAG` existe mais n'est pas utilisé par ces deux gabarits.
9. Les boutons de `[data-boutons]` n'ont ni `data-valeur` ni identifiant : le plan de test doit les viser par leur texte (`button:has-text(…)`).

## Phase de test du 2026-11-26 : validé au tour 01

- Correctif C de la factory porté (commit 42a29b2) : fichiers identiques à la base, copiés depuis `_trame/_template` ; `KINDS` en fonction ; `typescript` + `tsc --noEmit` dans `check:statique`. Build, 139 tests, `check:statique` à 0.
- Un passage sous le verrou : `check:navigateur` à 0 (layout 21 pages × 4 largeurs, premier écran, contraste, saisie), 83 captures, 0 erreur JS.
- Tour 01 (`reports/test-naif-2026-11-26-tour01`, version 42a29b2) : Sarah 8 / 7 / 7, Liam 8 / 8 / 7, Margaret 8 / 7 / 8 ; moyennes 8,0 / 7,3 / 7,3. `check-test-naif.py` : 0 défaut.
- Consigne de l'éditeur : un seul tour, aucune correction après. `main` = code testé. Les corrections écrites avant la consigne sont dans la branche locale `corrections-apres-tour01` (acabcad) : statique à 0, jamais vue dans un navigateur, jamais testée. À fusionner ou non (détail : `synthese.md` du tour).
- Trois reproches principaux : aucun lien pour commander après le résultat ; le chiffre « 1 » imprimé sur le mot « documents » (page apostille) ; sigles et phrases internes (FCDO, GRO, « Forget it », nom de fichier sur la page Method).

### Défauts de factory vus à cette phase
10. `tsc --noEmit` : `astro.config.mjs` du gabarit, `item.lastmod = new Date(…)` (type string attendu) ; corrigé dans le site par `.toISOString()`.
11. Test 26c §14 : il compare `def` à `params.exemple.valeurs.<id>` par identifiant seul ; un site où la même lettre sert à deux champs de sens différent échoue (4 ids renommés ici : `doc`, `pp`, `use`, `kn`).
12. `NumberField` : `pr-14` fixe, une unité longue (« documents ») passe sous le chiffre.
13. Libellés du correctif C : « Forget it » lu comme une rebuffade par les trois testeurs ; « so the other pages can use it » incompris.
14. `engine.test.ts` (toutes les combinaisons) dépasse 5 s par test quand le Mac est chargé : `testTimeout` porté à 120 s dans le site.
15. `PageLayout.astro` date encore avec `LANG_TAGS` (encart auteur « November 26, 2026 » sur un site britannique).

## Portage de la factory du 27/11 (correctifs D, D3, D4) — 2026-11-27

- Corrections d'après tour 01 reprises (`git checkout acabcad -- src`, commit 6bd68ae) : lien vers l'office, unité du champ, délai irlandais « not counting the time in the post », sigles, page Method, « Clear my choice ».
- Trame fusionnée à trois voies (base `banc-D/_trame` 6bc88c2, trame `_trame` d85355f), commit 788d146 : lib, composants, `Exemple.astro`, `exemple-page.ts`, tests 27 / 27b / 27c, scripts de contrôle D2, `check:statique` + `check-charte`, `check-reste-autre-site`, `relever-statique`. Conflits réglés à la main : `PageLayout` (date en `LOCALE_TAG` du site gardée + prop `hero` de la trame), `NumberField` et `libelles-trame` (version trame, elle contient déjà « Clear my choice »).
- Specs (commit 01a9d66) : étape suivante par issue (`out.ensuite`), tirée des pages officielles déjà lues (lien « Open the official page » de `params.sources`) ; la ligne « Office » passe dans l'étape suivante (résultats plus courts) ; verdicts en gros (`reponse`) pour legalise, declform, onlinedecl, sickleave ; alertes devenues étapes suivantes quand c'étaient des consignes. Règle « argent d'abord » : le test D5 du banc (`trame-2026-11-27d`, pas encore dans `_trame`) passe sur les specs du site (seul le cas de rendu échoue : composant D5 non livré).
- Pages : exemple chiffré du résumé marqué `<!--ex-->` (accueil, apostille-british-birth-certificate), rendu par `exempleEnLigne`.
- Statique à 0 (`reports/logs/check-statique-2026-11-27.log`). PLAN-TEST : « Fast service » en bouton.

### Défauts de factory vus au portage
16. `_template/src/lib/exemple-page.ts` l. 11 : sans marqueur, `exempleEnLigne` renvoie le résumé échappé, que `Clamp.astro` échappe encore (« Land &amp;amp; Property Services »). Contourné dans le site : appel seulement si le résumé contient `<!--ex-->`.
- D6 (libellé du repli « Affiner le calcul : N autres données ») non porté : captures déjà faites quand la consigne est arrivée. Le site n'a d'ailleurs aucun champ en repli (`avance`).
- Passage sous verrou : check:navigateur à 0, 84 captures, 0 erreur JS. Tour 02 (`reports/test-naif-2026-11-27-tour02`, version 01a9d66) : 8/7/7, 8/7/7, 8/7/8 → 8,0 / 7,0 / 7,3 (tour 01 : 8,0 / 7,3 / 7,3). `check-test-naif.py` : 0 défaut. Arrêt : aucune correction après le tour.
