# documentfeecheck.com — test naïf, tour 02 (2026-11-27, commit 01a9d66)

Portage de la factory du 27/11 (correctifs D, D3, D4 ; D6 non porté) et corrections d'après tour 01 (branche acabcad). Trois testeurs neufs (opus, lancés un par un), un cas tapé par persona (captures 08, 09, 10), un lot de 40 images chacun. Contrôles navigateur à 0 avant les captures, 0 erreur JS.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sarah (Leeds, acte + apostille pour l'Espagne) | 8 | 7 | 7 |
| 2 Liam (Toronto, Ontario, service rapide) | 8 | 7 | 7 |
| 3 Margaret (Brisbane, 3 copies d'acte de décès) | 8 | 7 | 8 |
| Moyenne | 8,0 | 7,0 | 7,3 |
| Tour 01 (rappel) | 8,0 | 7,3 | 7,3 |

Seuil atteint. Consigne du portage : un seul tour, aucune correction après. Chaque ligne ci-dessous est donc « non retenu » pour ce tour, avec la raison ou la piste pour un tour suivant.

## Décisions

| Difficulté | Testeurs | Décision |
|---|---|---|
| Boutons d'une valeur d'exemple non enfoncés (« Example: Standard », « Example: Europe ») : quel tarif est affiché ? | 1, 2, 3 | non retenu : dessin du bouton d'exemple de la trame (maquette AVANT-APRES-2, décision de l'éditeur : garder l'actuel) ; défaut de factory signalé, c'est le reproche n° 1 des trois testeurs |
| Le titre du résultat ne dit pas les choix retenus (service, retour Europe) | 1, 3 | non retenu : aucune correction après le tour ; piste simple pour un tour suivant (ajouter le service et le retour dans `head[0]`) |
| Supplément de £3.50 sans référence d'index GRO absent du total apostille | 1 | non retenu : aucune correction après le tour ; l'outil « ukbirth » n'a pas le champ « index reference » de l'outil « birth » (à ajouter, chiffre déjà sourcé) |
| Étape 2 (FCDO) sans lien dans « Next step » | 1 | non retenu : aucune correction après le tour ; le lien GOV.UK « Get your document legalised » est déjà dans les sources (ajout simple au tour suivant) |
| Pas de délai total certificat + apostille | 1 | non retenu : aucune source ne donne un total ; additionner deux délais serait un chiffre de notre cru (même décision qu'au tour 01) |
| Prix standard et rapide pas côte à côte | 2 | non retenu : même décision qu'au tour 01 ; le tableau du repli les met côte à côte |
| Quel format pour un passeport | 2 | non retenu : aucune source lue ne le dit (même décision qu'au tour 01) |
| Texte et tableau sous le résultat commencent par l'Angleterre | 2, 3 | non retenu : texte statique commun aux cinq pays (même décision qu'au tour 01) |
| Option la plus rapide possible / FAQ urgence loin du résultat | 2, 3 | non retenu : FAQ de la trame repliée sous l'outil ; aucune correction après le tour |
| « 3 death certificates » contre « copies » dans le formulaire | 3 | non retenu : aucune correction après le tour ; libellé à aligner (« 3 certified copies ») au tour suivant |
| Délai et envoi postal compris ou non (Queensland) | 3 | non retenu : la page lue ne le dit pas, rien n'est écrit sans source |
| « Next step » trop mince (pièces à fournir, qui peut commander) | 3 | non retenu : pièces et ayants droit non relevés dans les sources lues ; rien n'est ajouté sans source |
| Intitulé du repli « Fees place by place, steps and details » | 1, 2, 3 | non retenu : aucune correction après le tour ; libellé du site à reprendre (« Fees for every place, and the steps ») |
| Sigles et jargon (GRO, FCDO, stat dec, apostille, « per 1.5 kg parcel ») | 1, 2, 3 | non retenu : chaque terme est défini sur sa page ; « stat dec » est le mot cherché en Australie (même décision qu'au tour 01) |
| Phrase sur l'Écosse sans prix dans le résumé apostille | 1 | non retenu : le prix écossais a deux valeurs officielles (alerte de l'outil) ; phrase à reprendre au tour suivant |
| e-Apostille à £35 cité sur la page apostille | 1 | non retenu : vrai tarif officiel, exclusion des actes dite dans l'outil et la FAQ |
| Accueil et menu très britanniques pour un Canadien | 2 | non retenu : le menu couvre les cinq pays ; pas de page par pays dans ce site |
| Lien « Add the apostille » jargon pour un Canadien | 2 | non retenu : lien de suite commun de la page, le mot est défini sur la page cible |
| « Certified copy of a passport » rangé sous « Use abroad » | 3 | non retenu : rangement du menu, aucune correction après le tour |
