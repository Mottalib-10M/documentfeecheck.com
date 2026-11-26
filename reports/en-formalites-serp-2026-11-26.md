# SERP — Formalités, apostille, copies d'actes (UK IE CA AU NZ, anglais) — 2026-11-26

**Méthode.** Pas de Chrome pour cette préparation : relevé par recherche web (moteur de l'outil, **non géolocalisé**, US),
12 requêtes : « UK apostille cost how long », « change of name NSW cost », « statutory declaration form who can witness Australia »,
« replacement birth certificate cost Canada Ontario », « change of name deed poll UK enrolled unenrolled cost », « online stat dec Australia »,
« stat dec for sick leave template Australia », « how to get a copy of divorce certificate UK cost », « certified copy of passport who can certify UK »,
« apostille british birth certificate cost total », « change name on land registry fee », « legalize documents apostille vs legalisation Canada New Zealand ».
S'ajoutent les SERP relevés par l'agent d'étude le 2026-11-25 (RAPPORT.md, idée 4 : translayte.com, recordinglaw.com, karmactive.com, nsw.gov.au, sa.gov.au).
Pas de capture : **à refaire dans Chrome, géolocalisé dans chacun des 5 pays (au moins UK, AU, CA), avant la mise en ligne** (§2.1).

**Volume (§2.0).** ≈ 284 600 recherches par mois (`check-volumes.py`, bornes basses 90 000), 18 requêtes-cibles,
KP objetech 2026-11-25 (5 zones sommées, English), liste fermée `en-formalites-volumes-2026-11-25.csv`.
Sans les 2 têtes ajoutées (death / marriage certificate, mesurées en passe 3 de l'étude) : 227 684, toujours au-dessus du seuil.
Enchère haute : 6,75 € (online stat dec), 6,69 € (legalize documents), 5,55 € (stat dec for sick leave), 4,27 € (change of name deed) ; médiane ≈ 3,5 €.

## Top 10 consolidé (toutes requêtes)

| # | Site | Classe | Ce qu'on y voit |
|---|---|---|---|
| 1 | gov.uk (get-document-legalised, change-name-deed-poll, copy-decree-absolute-final-order, certifying-a-document, HMLR AP1) | BLOQUÉ | Services officiels : un pays, une démarche, une page ; pas de total (copie GRO + apostille + port), pas de comparaison. |
| 2 | ag.gov.au, nsw.gov.au / service.nsw.gov.au, sa.gov.au, wa.gov.au, nt.gov.au, servicesaustralia.gov.au | BLOQUÉ | Registres BDM et Attorney-General : une page par État ; la page frais NSW n'affiche pas le montant dans l'extrait. |
| 3 | ontario.ca (+ O. Reg. 511/01), gov.bc.ca, international.gc.ca, govt.nz / mfat.govt.nz, nrscotland.gov.uk, hcch.net | BLOQUÉ | Officiels provinciaux et nationaux ; ontario.ca montre des prix différents selon l'instantané (35 $ règlement, 65-75 $ service premium). |
| 4 | translayte.com, the-apostilles-group (squarespace), uniwide.co.uk, companiesmadesimple.com, idocscanada.ca | DÉFENDU, leads | Prestataires d'apostille : 95-135 £/$ par document « FCDO inclus », sans dire le tarif officiel ni le délai réel. |
| 5 | sprintlaw.com.au, legalvision.com.au, slatergordon.co.uk, first4lawyers.com, stowefamilylaw.co.uk | DÉFENDU, leads | Cabinets : « Black Friday Up to $500 off your legals » (sprintlaw) sur stat dec sick leave ; forfait 210 £ pour un deed poll. |
| 6 | postoffice.co.uk, aatos.app | DÉFENDU | Certification payante (dès 12,75 £) ; ne dit pas qui d'autre peut certifier gratuitement. |
| 7 | mybusiness.com.au, employmenthero.com, hola.health, wonder.legal | PRENABLE | Modèles et fiches RH sans outil ; hola.health = télé-certificats médicaux. |
| 8 | moneyguide.org.uk, oceanfinance.co.uk, gulbenkian.co.uk | PRENABLE | Articles : coût du deed poll (montant 50,32 £ périmé encore cité), divorce « jusqu'à 65 £ » contredit par gov.uk (14 £ avec numéro d’affaire, 89 £ la recherche par tranche de 10 ans, lu le 2026-11-26). |
| 9 | recordinglaw.com, karmactive.com, stepstojustice.ca | PRENABLE | Pages État par État en texte, sans calcul, montants non recoupés (étude du 25). |
| 10 | forums (moneysavingexpert, settlement.org, HMLR customerhelp) | PRENABLE | Forums classés faute de réponse claire. |

**Décompte.**
- CLONE : 0. Aucun site ne calcule le total d'une démarche (copie certifiée + apostille + port, par pays et État) ni ne compare les 5 pays.
- Des articles et forums sont classés en page 1 : le SERP **n'est pas imprenable**.
- Requête « online stat dec » : le moteur a renvoyé des statistiques numériques hors sujet (DataReportal) — signe d'un SERP mal servi (à confirmer dans Google.com.au).

**Décision (§2.1) : GO sous réserve.** Volume > 100 000, 0 CLONE, PRENABLE nombreux.

**Réserves dites franchement.**
- **Navigation vers l'officiel** : une part des têtes (« apostille », « replacement birth certificate », « change name on driving licence ») vise le service officiel lui-même (gov.uk, Service NSW, ServiceOntario). Les clics viendront des requêtes qui demandent un coût, un délai, un choix (« which form », « who can witness », « enrolled or not ») : chaque page doit répondre à cela, avec le lien officiel en sortie.
- **AI Overview** probable sur « statutory declaration », « apostille ».
- **Réserve de l'étude (vitalrecordcost.com)** : traitée dans `PLAN-PAGES.md` §0 ; vitalrecordcost.com est US seul (États, USD, en + es) ; aucune page US ici.
- YMYL juridique / administratif : chaque montant relu sur la source officielle (`sources-*.md`).

## Défauts constatés (§2.4)

1. **Leads sans résultat.** translayte.com, the-apostilles-group, uniwide.co.uk vendent l'apostille UK 95-135 par document sans afficher le tarif FCDO ni le total « fais-le toi-même » ; sprintlaw.com.au met « Up to $500 off your legals » sur ses pages stat dec.
2. **Faux, périmé ou contradictoire.**
   - Deed poll : montant d'enrôlement de 50,32 £ encore cité par des articles, alors que gov.uk affiche 53,05 £ (lu le 2026-11-26).
   - Copie de divorce E&W : un article donne « jusqu'à 65 £ », un flipbook 89 £ ; gov.uk : 14 £ avec le numéro d’affaire, 89 £ sans (lu le 2026-11-26, `sources-uk-ie.md`).
   - ontario.ca : prix différents selon les versions (règlement 35 $ / 45 $ contre service premium 65-75 $).
   - Notaries Society : apostille « 35 à 45 £ », page non datée.
3. **Texte sans outil.** recordinglaw.com, karmactive.com, moneyguide.org.uk, mybusiness.com.au : tableaux ou modèles, aucun calcul par pays/État, aucun total.

## Sources du relevé

[gov.uk legalisation](https://www.gov.uk/get-document-legalised), [gov.uk deed poll](https://www.gov.uk/change-name-deed-poll),
[gov.uk final order](https://www.gov.uk/copy-decree-absolute-final-order), [gov.uk certifying](https://www.gov.uk/certifying-a-document),
[HMLR AP1 name change](https://gov.uk/government/publications/change-the-register-ap1/guidance-change-your-name-after-marriage-or-civil-partnership),
[ag.gov.au witnesses](https://www.ag.gov.au/legal-system/statutory-declarations/who-can-witness-your-statutory-declaration),
[nsw.gov.au BDM fees](https://nsw.gov.au/departments-and-agencies/births-deaths-marriages/processing-times),
[ontario.ca birth certificate](https://www.ontario.ca/page/get-or-replace-ontario-birth-certificate), [O. Reg. 511/01](https://www.ontario.ca/laws/regulation/010511),
[international.gc.ca authentication](https://www.international.gc.ca/gac-amc/about-a_propos/services/authentication-authentification/step-etape-1.aspx),
[govt.nz authentications](https://www.govt.nz/authentications), [translayte.com](https://translayte.com/apostille-and-legalisation-services/uk-apostille.md),
[uniwide.co.uk](https://www.uniwide.co.uk/uk-apostilled-documents-service/), [sprintlaw.com.au](https://sprintlaw.com.au/articles/how-to-write-a-statutory-declaration-for-sick-leave-in-australia/),
[moneyguide.org.uk](https://moneyguide.org.uk/answers/how-much-does-a-deed-poll-cost-uk/), [postoffice.co.uk](https://www.postoffice.co.uk/identity/document-certification),
[mybusiness.com.au](https://www.mybusiness.com.au/how-we-help/our-services/hr-and-workplace/workplace/workplace-document-template-library/12617/statutory-declaration-personal-carers-leave).
