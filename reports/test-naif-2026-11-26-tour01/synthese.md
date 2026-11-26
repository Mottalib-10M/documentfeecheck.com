# documentfeecheck.com — test naïf, tour 01 (2026-11-26, commit 42a29b2)

Trois testeurs neufs, un cas tapé par persona (captures 08, 09, 10). Contrôles navigateur à 0 avant les captures.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sarah (Leeds, acte + apostille pour l'Espagne) | 8 | 7 | 7 |
| 2 Liam (Toronto, Ontario, service rapide) | 8 | 8 | 7 |
| 3 Margaret (Brisbane, 3 copies d'acte de décès) | 8 | 7 | 8 |
| Moyenne | 8,0 | 7,3 | 7,3 |

Seuil atteint. Consigne de l'éditeur reçue pendant le tour : un seul tour, aucune correction après. Les corrections déjà écrites avant la consigne ne sont PAS dans la version validée : elles sont rangées dans la branche locale `corrections-apres-tour01` (commit acabcad, statique à 0, jamais vue dans un navigateur, jamais testée). `main` reste au code testé (42a29b2). Dans le tableau, « corrigé (branche) » = corrigé dans cette branche seulement, à fusionner si l'éditeur le décide.

## Décisions

| Difficulté | Testeurs | Décision |
|---|---|---|
| Aucun lien d'action après le résultat (« je commande où ? ») | 1, 2, 3 | corrigé (branche) : le résultat d'un acte (naissance, mariage, décès) porte le lien « Open the official page: … → » de l'office (page lue) |
| Champ « Documents to apostille » : le « 1 » imprimé sur le mot « documents » | 1, 2, 3 | corrigé (branche) : la place réservée à l'unité suit sa longueur (`NumberField`, défaut de factory) |
| Irlande : « return postage included » contre « postage excluded » | 1 | corrigé (branche) : la source dit « 3-7 working days from date of receipt (excluding postage) » ; le délai s'écrit « not counting the time in the post » |
| « you pay twice » (bandeau) contre « three payments » (texte) ; « FCDO » dans le bandeau | 1 | corrigé (branche) : « you pay the register office, then the Foreign Office and its courier » |
| « Where the apostilled certificate is sent » / « Europe » : pays du mariage ou adresse de retour ? | 1 | corrigé (branche) : libellé « Where the Foreign Office posts it back to you » |
| Sigles FCDO, e-Apostille dans l'alerte du résultat | 1, 3 | corrigé (branche) : « the Foreign, Commonwealth and Development Office (FCDO) issues no electronic apostille » |
| « Forget it » sonne comme une rebuffade | 1, 2, 3 | corrigé (branche) : « Clear my choice » (libellé de la trame, changé dans le site ; défaut de factory noté) |
| Phrase mémoire « Your choice stays on this device only… so the other pages can use it » | 1, 2, 3 | non retenu : libellé commun de la trame (correctif C), imposé par son test ; signalé comme défaut de factory |
| Page Method : « `src/data/params-2026.json` », « refused automated reading » | 1, 2, 3 | corrigé (branche) : « kept in one checked list », « we could not open these official pages, or they gave no amount » |
| Repli d'accueil « …and what we could not read » | 1, 2, 3 | corrigé (branche) : « All fees side by side, a worked example and the offices with no figure » |
| Tableau stat dec : intitulés « None », « 1 », « 3 »… sans dire de quoi | 1, 2, 3 | corrigé (branche) : « No exhibit », « 1 exhibit », « 3 exhibits »… |
| « First copy A$58.10 » puis « Each further copy A$58.10 » : deux lignes, même prix | 3 | corrigé (branche) : une seule ligne « Each copy » quand le prix est le même |
| Description Google : « every Canadian province read » | 2 | corrigé (branche) : « Canadian provinces, Australian states and New Zealand, with times » |
| Dates « 26 November 2026 » et « November 26, 2026 » sur la même page | 1, 2, 3 | corrigé (branche) : `PageLayout` date en en-GB (défaut de factory n° 8, restait dans l'encart auteur) |
| « Example… » reste affiché après le choix de la nation (cas 08) | 1, 3 | non retenu : règle de la trame, la mention reste tant que les autres champs gardent les valeurs de l'exemple (ici Standard et Europe, qui sont bien celles de Sarah) |
| Frais possibles hors total (index reference £3.50, traduction, acte déjà en main) | 1 | non retenu : la traduction et l'acceptation d'un ancien acte n'ont pas de tarif officiel lu ; le délai sans référence est déjà dans la ligne « Certificate » |
| Pas de délai total acte + apostille | 1 | non retenu : aucune source officielle ne donne un total ; additionner deux délais serait un chiffre de notre cru |
| « Délai le plus court » non affirmé ; standard et rapide pas côte à côte | 2 | non retenu : l'office publie deux services, le site ne peut pas affirmer qu'il n'en existe pas d'autre ; le tableau du repli les met côte à côte |
| Liste « Format » sans repère pour un passeport | 2 | non retenu : aucune source lue ne dit quel format exige chaque bureau des passeports ; la FAQ de la page traite la question |
| Texte et FAQ commencent par l'Angleterre après le choix « Ontario » | 2 | non retenu : texte statique commun aux cinq pays, le résultat de l'outil répond pour le lieu choisi ; à revoir si une page par pays est créée |
| Liste « Service » sous « Format » | 2 | non retenu : ordre commun aux trois outils d'actes, le résultat reste visible à l'écran suivant |
| Résultat sous le premier écran du cas 10 | 3 | non retenu : quatre champs sur un téléphone ; le résultat suit le dernier champ sans défilement long (check-premier-ecran à 0) |
| Envoi postal compris ou non (Queensland) | 3 | non retenu : la page lue ne le dit pas ; rien n'est écrit sans source |
| Jargon des pages hors de son sujet (deed poll, stat dec, apostille dans le lien de suite) | 1, 2, 3 | non retenu : chaque terme est défini en tête de sa page ; « stat dec » est le mot que cherchent les Australiens |
| Menu : pas d'entrée Method ni About ; texte de la page visible sous le menu | 2, 3 | non retenu : ces pages sont dans le pied ; le bas de capture du menu tient au dispositif (page sous le panneau) |
| Pastilles rapides : 3 lieux sur 7 (stat dec) | 1, 2, 3 | non retenu : raccourcis de la trame (les trois lieux les plus demandés), la liste complète est juste au-dessus |
| « Sources » dans le résultat ressemble à un titre, source en gris | 1, 2, 3 | non retenu : composant de la trame (repli) ; le lien vers la page officielle est maintenant sous le résultat |
| Accueil centré sur la naissance, pas de ligne décès dans le tableau | 3 | non retenu : l'outil d'accueil propose « Death certificate » en bouton ; le tableau reste à trois colonnes pour tenir sur un téléphone |
