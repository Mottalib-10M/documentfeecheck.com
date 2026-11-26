RAPPORT TEST NAÏF — documentfeecheck.com — Liam, 24 ans, Toronto, né en Ontario
Question : « Quel est le prix, et quel est le délai le plus court ? »
Base : les 83 captures du dossier, toutes ouvertes ; rien d'autre.

## 1. Concept

**Après 5 s.** Un comparateur de frais officiels pour papiers d'état civil. Le titre « Document fees: what the office really charges » et la phrase « choose yours to see the office, the fee and the wait » le disent d'emblée. Venant de Google, Liam atterrit plutôt sur « Replacement birth certificate: the official fee and the wait », qui colle au titre du résultat : il sait qu'il est au bon endroit.

**Après 2 min.** Un site indépendant qui donne le tarif officiel, le bureau et le délai, par pays puis par province. Il ne commande rien et ne demande aucune donnée : « Independent site: not a government office, not an agency, no contact details asked. »

**Pour qui.** Quelqu'un qui doit refaire ou légaliser un papier au Royaume-Uni, en Irlande, au Canada, en Australie ou en Nouvelle-Zélande.

**Bénéfice concret pour Liam.** En trois gestes il lit « CA$55 », « ServiceOntario », « 5 business days including delivery by courier ».

**Limites.**
- Le site donne le chiffre mais pas la suite : aucun bouton vers la page de commande officielle.
- La description Google contient une coquille : « every Canadian province read ». Le mot « read » n'a aucun sens pour un lecteur.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'outil, non pour le texte autour.**

L'outil (boutons pays, listes, gros chiffre) est limpide. Ça décroche à cinq endroits :
- **Texte centré sur l'Angleterre.** Sous le résultat ontarien, le paragraphe commence par « In England and Wales the General Register Office charges £12.50… ». La FAQ demande « What is the GRO index reference… ». Un Canadien croit lire la page d'un autre.
- **Jargon non expliqué.** « apostille » (expliqué seulement dans le repli d'accueil et sur la page Apostille), « GRO », « FCDO », « deed poll », « enrolled; none unenrolled », « exhibit », « stat dec ».
- **Vocabulaire interne.** « what we could not read », « What counts as read », « Offices we could not read », « refused automated reading ». On comprend que les chiffres sont aspirés par un robot, ce qui inquiète plus que ça ne rassure.
- **Code visible sur la page Method.** « `src/data/params-2026.json` » apparaît avec ses accents graves.
- **Choix « Format » sans aide.** « Standard certificate » ou « Long form or certified copy of the registration » : rien ne dit lequel sert pour un passeport.

## 3. Parcours écran par écran

**01-accueil-1 / suite1.**
- Compris : titre, deux rangées de boutons (« Country that issued the document », « What you need »), cadre vide « Choose the country / Choose to see your result. »
- Légère hésitation sur « issued » : il traduit par « Canada » sans mal.

**01-accueil-suite1 à suite4, et replis.**
- Compris : le paragraphe cite « CA$25 in Ontario », ce qui lui donne un premier prix sans rien toucher. Les listes de liens sont claires.
- Coince : le repli « All fees side by side, the example and what we could not read » a un titre bizarre.
- Coince : la carte « Sources 26 November 2026 » n'a pas de chevron ; on ne sait pas si elle s'ouvre.
- Coince : le tableau replié écrit « £53.05 enrolled; none unenrolled », incompréhensible.

**02-menu-1 / suite1.**
- Très bien : chaque rubrique porte une phrase d'intention, par exemple « I need a copy of a certificate or court order » ou « My document is going to another country ».
- Il trouve « Replacement birth certificate » en 2 s.
- Manque : aucune entrée « Method » ou « About » dans le menu.

**03-en-replacement-birth-certificate (avant choix).**
- Compris : « Country of birth », cinq boutons.
- Coince : le texte parle d'abord de £ et d'« index reference ». L'Ontario n'arrive qu'après « Read the rest of this answer ».
- Coince : le repli « Fees place by place, steps and details » s'ouvre sur « …in the United Kingdom and Ireland ». Le Canada est plus bas, hors capture.

**04-en-apostille.**
- Défaut visuel : dans le champ « Documents to apostille », le chiffre « 1 » chevauche le mot « documents » (on lit « doc1uments »).
- Le même type de champ s'affiche proprement en capture 10 (« 3 copies »).
- Le reste est clair mais ne concerne pas Liam.

**05-en-change-of-name.**
- Clair.
- « A child, on their own application » est obscur.
- Le lien « Then update your driving licence → » est logique.

**06-en-statutory-declaration.**
- Liam ne sait pas ce que c'est ; la définition du bandeau aide.
- Incohérence : la liste propose sept lieux, mais les puces du cadre vide n'en proposent que trois (« England and Wales », « Australia », « Ireland »).
- Tableau replié illisible : intertitres « None », « 1 », « 3 », « 5 », « 15 », « 20 » sans dire qu'il s'agit du nombre d'« exhibits ».

**07-en-method.**
- Rassure : « A fee is published here only when we have read it on the office's own page ».
- Rassure : « What the site does not do: It orders nothing and files nothing ».
- Coince : chemin de fichier avec accents graves, section « 6. Tests », liste « Offices we could not read ». Liam zappe.

**08 (cas d'une autre personne).**
- Résultat très lisible : « £89.50 » décomposé en trois lignes, avec délais et un avertissement orange net.
- La mention « Example for a birth certificate sent to Spain… Change the answers to see your own result. » est honnête.

**09 (son cas).**
- Compris sans effort : « Canada » puis « Ontario », et le résultat apparaît.
- Il lit « One birth certificate, Ontario / CA$55 / Office: ServiceOntario / When: 5 business days including delivery by courier ».
- Coince : les points sont détaillés en section 6.

**10 (cas d'une autre personne).**
- Excellent : « A$174.30 », « First copy », « Each further copy », bureau, délai.
- Modèle à suivre pour la page naissance.

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Boutons pays | oui | oui | oui | 5/5 |
| Liste « Province or territory » | oui | oui | oui | 5/5 |
| Liste « Service » (Standard / Fast service) | oui, mais sous « Format » et en bas d'écran | oui | cruciale pour lui | 3,5/5 |
| Liste « Format » | oui | non : aucune aide pour un passeport | oui | 2/5 |
| Carte résultat (prix, bureau, délai) | oui | oui | oui | 5/5 |
| « Sources » dans la carte | peu : ressemble à une étiquette, pas à un bouton | à moitié | moyenne | 2/5 |
| « Your choice stays on this device only… Forget it » | oui | à moitié | faible | 2,5/5 |
| « Read the rest of this answer » | oui | oui | faible pour lui (texte anglais d'abord) | 3/5 |
| Repli « Fees place by place, steps and details » | oui | titre vague | Canada enfoui | 2,5/5 |
| FAQ | oui | oui | oui : « How fast can I get a birth certificate in an emergency? » et « Is a short birth certificate enough, or do I need the long form? » sont ses deux vraies questions, mais fermées | 3,5/5 |
| Menu ☰ | oui | oui | oui | 4,5/5 |
| Lien « Need it for another country? Add the apostille → » | oui | non : « apostille » inconnu | non pour lui | 2/5 |
| « Related pages » | oui | oui | non pour lui | 3/5 |
| Pied « About this site, legal notices and all pages » | bas de page | oui | faible | 3/5 |

Sur « Sources » : une fois ouvert, on lit « Ontario: Get or replace an Ontario birth certificate, read on 26 November 2026. » en gris. On ne sait pas si c'est cliquable.

## 5. Enchaînement et navigation

- **Google vers la page :** cohérent, le titre de la page reprend celui du résultat.
- **Fil d'Ariane** « Home / Replacement birth certificate » : clair.
- **Menu :** bien rangé, par intention.
- **Outil d'accueil et outil de page :** même logique de boutons puis listes, cohérent.
- **Cul-de-sac après le résultat.** Liam a son chiffre et son délai, mais aucune action évidente du type « commander chez ServiceOntario ». Il repart sur Google.
- **Dates incohérentes.** « 26 November 2026 » dans le texte, « November 26, 2026 » dans l'encart auteur.
- **Page Method.** Accessible seulement par le petit lien « Method and sources » ; absente du menu.

## 6. Difficultés classées

**1. Écran 09, carte résultat : aucun lien d'action.**
- Vécu : « OK, 55 $, 5 jours… et je clique où ? »
- Recommandation : un lien visible dans la carte, par exemple « Order on ServiceOntario's official page → ». Rendre « Sources » visiblement cliquable.

**2. Écran 09 : « délai le plus court » non affirmé.**
- Vécu : il voit « Fast service » à 5 jours ouvrés, mais ne sait pas s'il existe plus rapide (guichet, urgence). La réponse est cachée dans une FAQ fermée.
- Recommandation : une ligne sous « When », par exemple « Fastest option published by ServiceOntario. Standard: CA$25, [délai standard]. »
- Sur le modèle de la capture 10, afficher les deux services côte à côte.

**3. Écran 09, liste « Format » : aucun repère pour un passeport.**
- Vécu : « Standard certificate » ou « Long form or certified copy of the registration » ? Il risque de commander le mauvais.
- Recommandation : une aide sous le champ, par exemple « Not sure? See which format a passport application asks for ↓ », pointant vers la FAQ.

**4. Écrans 03 et 09 : texte et FAQ centrés sur l'Angleterre après le choix « Ontario ».**
- Vécu : « Ce site est pour les Britanniques. »
- Recommandation : commencer le paragraphe par le lieu choisi, par exemple « In Ontario, ServiceOntario charges CA$25, or CA$55 for its fast service. »
- Faire remonter le tableau canadien en tête du repli.
- Remplacer « What is the GRO index reference… » par « (England and Wales) What is the GRO index reference… ».

**5. Écran 09 : liste « Service » trop bas.**
- Vécu : le premier résultat est le standard ; quelqu'un de pressé peut s'arrêter là.
- Recommandation : mettre « Service » avant « Format », ou en deux boutons « Standard » / « Fast service » comme les pays.

**6. Écran 09 : phrase de confidentialité confuse.**
- Texte actuel : « Your choice stays on this device only and is never sent anywhere, so the other pages can use it. Forget it ».
- Remplacement proposé : « Your choices are saved on this phone only, to pre-fill the other pages. Clear my choices ».

**7. Écran 04 : chiffre superposé au mot.**
- Le « 1 » chevauche « documents » dans « Documents to apostille ». Défaut visuel à corriger ; le champ « 3 copies » de la capture 10 est correct.

**8. Écrans 01, 06, 07 : vocabulaire interne et tableaux sans légende.**
- « what we could not read » devient « places with no published fee ».
- « Offices we could not read » devient « Offices whose fee we could not confirm ».
- Retirer « `src/data/params-2026.json` » et la section « 6. Tests », ou les reformuler sans jargon.
- Tableau 06 : écrire « No exhibit », « 1 exhibit », « 3 exhibits ».
- Google : remplacer « every Canadian province read » par « every Canadian province ».

## 7. À garder

- Le gros chiffre suivi de « Office » et « When » : la réponse en un coup d'œil.
- Le résultat immédiat, sans bouton « calculer » et sans e-mail demandé.
- « Independent site: not a government office, not an agency, no contact details asked. »
- La date de lecture partout (« read on 26 November 2026 ») et l'honnêteté de « where a page could not be read, no figure is shown ».
- Le menu par intentions (« I need a copy of a certificate or court order »).
- La décomposition des totaux des captures 08 et 10.
- Les questions de FAQ, bien choisies.

## 8. Notes

Clarté : 8/10
Facilité : 8/10
Utilité : 7/10

**Justification.**
- **Clarté.** Il sait dès le premier écran ce que fait le site et pour qui.
- **Facilité.** Il obtient « CA$55 / 5 business days » seul en moins d'une minute, avec une petite hésitation sur « Format » et « Service ».
- **Utilité.** Sa réponse est là, mais pas tout à fait un 8 : rien ne confirme que c'est le délai le plus court, rien n'indique le format pour le passeport, et aucun lien ne permet d'agir.

**Non vérifié.**
- `parcours.txt` non lu (consigne : uniquement les .png).
- Les réponses des FAQ fermées ne sont pas visibles sur les captures.
- Le résultat « Standard » pour l'Ontario n'est pas visible non plus.
- Les pages sont coupées après 6 écrans : le tableau canadien du repli n'a pas pu être jugé.
