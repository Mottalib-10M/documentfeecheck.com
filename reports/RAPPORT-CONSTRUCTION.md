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
