# Rotation sectorielle

Pour être capable de répondre à la question :

{{"Quels sont les secteurs du marché qui prennent le leadership, et lesquels le perdent ?"|keyword}}

Il compare les onze ETF sectoriels SPDR au S&P 500 (`SPY`) sur plusieurs horizons, puis rassemble les résultats dans quatre lectures complémentaires :

| Bloc                  | Ce qu'il montre                                                    | Question à se poser                         |
| --------------------- | ------------------------------------------------------------------ | ------------------------------------------- |
| {{"Cadran"|keyword}}            | Le centre de gravité de la surperformance, à 4 horizons            | Où est le leadership, et a-t-il bougé ?     |
| {{"RRG"|keyword}}               | Force relative et accélération de chaque secteur                   | Qui monte, qui s'essouffle ?                |
| {{"Lecture + tableau"|keyword}} | Gains et pertes de rang, écarts chiffrés, flux                     | Qui entre, qui sort, avec quelle ampleur ?  |
| {{"Ratios"|keyword}}            | Cycliques contre défensifs, grandes contre petites capitalisations | Le marché prend-il ou réduit-il le risque ? |

{{"Principe fondateur : tout est relatif."|keyword}} Un secteur « surperforme » quand il fait mieux que le S&P 500, pas quand il monte. Un secteur peut baisser de 2 % et surperformer si le marché perd 5 %.

L’objectif est de donner une lecture transversale de la dynamique sectorielle. Plusieurs éléments du rapport sont des indicateurs de prix ou des approximations.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/rotation-sectorielle-entête.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Rotation sectorielle">
    <img src="/images/market-dashboard/rotation-sectorielle-entête.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Rotation sectorielle</em></figcaption>
</figure>

## En-tête : synthèse de la rotation

La partie supérieure indique le nombre d’ETF sectoriels retenus, l’indice de référence, la date de la dernière séance disponible et la source des données.

Quatre informations sont ensuite mises en avant :

| Indication | Signification |
|---|---|
| {{"Rotation 6M → 1M"|keyword}} | Secteur vers lequel pointe le cadran à 6 mois, puis secteur vers lequel il pointe à 1 mois. Cette comparaison résume le déplacement récent du leadership. |
| {{"Phase (1M)"|keyword}} | Phase du cycle économique associée au secteur désigné par l’aiguille à 1 mois. |
| {{"Leader 1M"|keyword}} | Secteur dont la performance relative sur un mois est la meilleure parmi les ETF disponibles. |
| {{"Dernier 1M"|keyword}} | Secteur dont la performance relative sur un mois est la moins bonne. |

La performance relative est exprimée en {{"points de pourcentage par rapport au S&P 500"|keyword}}. Par exemple, `+5,0` signifie que le secteur a fait environ cinq points de mieux que le `SPY` sur la période considérée. Une valeur négative signifie qu’il a sous-performé le S&P 500.

Il ne faut pas confondre cette valeur avec la performance absolue de l’ETF : un secteur peut progresser en Bourse tout en affichant une performance relative négative s’il progresse moins que le S&P 500.

## Le cadran de rotation sectorielle

Le cadran de gauche place les onze secteurs sur une roue organisée selon une lecture simplifiée du cycle économique. L’ordre de lecture est {{"horaire"|keyword}}.

### Les quatre phases du cycle

- {{"Les secteurs sont rangés dans l'ordre du cycle économique, dans le sens horaire."|keyword}} Début de cycle en bas à gauche, milieu de cycle en haut, fin de cycle à droite, défensifs en bas.
- {{"La bande extérieure"|keyword}} est colorée par phase :

| Phase | Secteurs | Couleur du cadran |
|---|---|---|
| {{"Début de cycle"|keyword}} | Finance, Consommation cyclique, Immobilier | Bleu |
| {{"Milieu de cycle"|keyword}} | Industrie, Technologie, Communication | Vert |
| {{"Fin de cycle"|keyword}} | Matériaux, Énergie | Orange |
| {{"Défensif"|keyword}} | Consommation de base, Santé, Services publics | Rouge |

- {{"L'anneau intérieur"|keyword}} est la "carte de chaleur" à 1 mois. Le chiffre dans chaque case est l'écart en points contre SPY. Vert = surperforme, rouge = sous-performe. Plus la couleur est intense, plus l'écart est grand (l'échelle s'adapte au plus grand écart du moment).

Cette répartition est une convention de lecture inspirée de modèles de rotation sectorielle. Elle simplifie la réalité : les secteurs ne passent pas mécaniquement d’une phase à l’autre et leur comportement dépend aussi des taux, de l’inflation, des bénéfices, des valorisations et des événements propres aux entreprises.

### Les secteurs autour de la roue

Chaque secteur occupe une portion du cadran. La couleur de son segment indique sa performance relative sur l’horizon sélectionné pour le cadran, actuellement {{"un mois"|keyword}} :

- {{"Vert"|keyword}} : performance supérieure à celle du S&P 500 ;
- {{"Rouge"|keyword}} : performance inférieure à celle du S&P 500 ;
- {{"Intensité de la couleur"|keyword}} : importance de l’écart relatif ;
- {{"Valeur inscrite dans le segment"|keyword}} : écart de performance relative, en points.

La bande colorée située à l’extérieur du cadran ne représente pas la performance : elle rappelle la phase de cycle attribuée au secteur.

### Les quatre aiguilles

Quatre aiguilles sont superposées au cadran. Chacune représente le centre de gravité de la surperformance relative des secteurs pour un horizon différent.

| Aiguille | Horizon | Ce qu'elle représente | Couleur |
|---|---|---|---|
| {{"6 mois" | keyword}} (6M) | 126 séances | Le leadership de fond, le « point de départ » | gris |
| {{"3 mois" | keyword}} (3M) | 63 séances | La tendance intermédiaire | bleu |
| {{"1 mois" | keyword}} (1M) | 21 séances | Le leadership récent | orange |
| {{"1 semaine" | keyword}} (1S) | 5 séances | Le tout dernier mouvement (bruyant) | foncé |

L’aiguille ne pointe pas simplement vers le secteur ayant la meilleure performance. Elle résume la répartition des performances relatives de l’ensemble des secteurs : chaque secteur contribue à la direction de l’aiguille en fonction de son écart relatif et de sa position sur la roue.

Le secteur indiqué à côté de chaque horizon est le secteur dont la position angulaire est la plus proche de celle de l’aiguille.

### La longueur de l’aiguille mesure la cohérence

La longueur de l’aiguille représente la {{"cohérence"|keyword}} du leadership sectoriel :

- une aiguille longue indique que les écarts relatifs se concentrent davantage dans une même direction du cadran,
- une aiguille courte indique un leadership plus diffus, avec des contributions sectorielles qui se compensent davantage.

| Cohérence (indicatif) | Lecture                                                                       |
| --------------------- | ----------------------------------------------------------------------------- |
| Plus de 50 %          | Leadership net : l'argent est concentré sur une zone du cycle                 |
| 25 à 50 %             | Leadership présent mais partagé                                               |
| Moins de 25 %         | Leadership diffus : le marché est sans thème dominant, l'angle est peu fiable |

La cohérence est affichée en pourcentage. Une valeur élevée rend la direction de l’aiguille plus lisible, une valeur faible invite à interpréter le secteur pointé avec davantage de prudence.

### L’arc de rotation

L’arc orange relie l’aiguille {{"6 mois"|keyword}} à l’aiguille {{"1 mois"|keyword}}. Il permet de visualiser le déplacement du leadership entre un horizon lent et un horizon plus court.

| Sens de l'arc   | Interprétation                                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| {{"Horaire"|keyword}}     | Le marché valorise une phase {{"plus avancée"|keyword}} du cycle (par exemple milieu → fin de cycle, ou fin de cycle → défensif) |
| {{"Antihoraire"|keyword}} | Retour vers une phase {{"plus précoce"|keyword}} (par exemple défensif → début de cycle)                                         |
| {{"Pas d'arc"|keyword}} inférieur à 15°  | Pas de rotation nette : le leadership est stable                                                                       |

La rotation affichée est une comparaison entre les centres de gravité des performances relatives à six mois et à un mois. Elle ne constitue pas une observation directe des flux monétaires entre les fonds.

### Lire les configurations

| Ce que vous voyez                                            | Interprétation probable                                                                 |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Les 4 aiguilles groupées, longues                            | Tendance de leadership stable et installée                                              |
| 6M sur les cycliques, 1M qui glisse vers les défensifs       | Rotation défensive : prudence croissante du marché                                      |
| 6M sur les défensifs, 1M vers début de cycle                 | Rotation de reprise : le marché anticipe une amélioration                               |
| 1S à l'opposé des trois autres                               | Mouvement très récent, à confirmer (souvent un simple rebond ou une prise de bénéfices) |
| Toutes les aiguilles courtes                                 | Marché sans thème : méfiez-vous des conclusions                                         |
| Aiguilles qui s'éventaillent dans le sens horaire de 6M à 1S | Rotation en cours et qui s'accélère                                                     |

## Le graphique RRG - Relative Rotation Graph

Le graphique compare la force relative de chaque secteur au S&P 500 et l’évolution récente de cette force. Chaque point terminal est identifié par le symbole de l’ETF sectoriel.

### Les deux axes

Le RRG utilise deux mesures :

| Axe                        | Formule                                                 | Lecture                                                                  |
| -------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| {{"Horizontal : RS-Ratio"|keyword}}  | 100 × MM20 / MM100 de la force relative (secteur ÷ SPY) | À droite de 100 : la force relative est au-dessus de sa tendance de fond |
| {{"Vertical : RS-Momentum"|keyword}} | 100 × RS-Ratio / RS-Ratio d'il y a 10 séances           | Au-dessus de 100 : la force relative accélère                            |

- {{"Axe horizontal - RS-Ratio"|keyword}} : niveau de la force relative du secteur par rapport au S&P 500 ;
- {{"Axe vertical - RS-Momentum"|keyword}} : évolution récente de cette force relative, son accélération ou son ralentissement.

La valeur {{"100"|keyword}} constitue le niveau de séparation des quadrants. Le graphique est centré sur `100` pour les deux axes.

Ce n'est {{"pas"|keyword}} la formule propriétaire JdK : c'est une approximation qui en reprend le principe :

```text
Force relative = clôture de l’ETF sectoriel / clôture du SPY
RS-Ratio = 100 × MM20(Force relative) / MM100(Force relative)
RS-Momentum = 100 × RS-Ratio actuel / RS-Ratio d’il y a 10 séances
```

Il s’agit d’un calcul construit à partir des cours disponibles dans le dashboard, il ne faut pas le présenter comme une reproduction certifiée d’un outil RRG propriétaire.

Correspondance entre les tikers et les [secteurs-suivis](#univers-suivi)

### Les quatre quadrants

| Quadrant | Couleur | Condition | Lecture |
|---|---|---|---|
| {{"EN TÊTE" | keyword}} | vert | RS-Ratio ≥ 100 et RS-Momentum ≥ 100 | Le secteur est plus fort que le marché, il surperforme et accélèreet sa force relative progresse. C’est la {{"zone de leadership" | keyword}}. |
| {{"AFFAIBLI" | keyword}} | orange | RS-Ratio ≥ 100 et RS-Momentum < 100 | Le secteur reste relativement fort, il surperforme encore mais son momentum relatif ralentit : {{"prise de bénéfices possible"|keyword}} |
| {{"EN RETARD" | keyword}} | rouge | RS-Ratio < 100 et RS-Momentum < 100 | Le secteur est moins fort que le marché, il sous-performe et ralentit sa dynamique relative reste défavorable : {{"à éviter ou à alléger" | keyword}} |
| {{"EN REPRISE" | keyword}} | bleu | RS-Ratio < 100 et RS-Momentum ≥ 100 | Le secteur reste en retrait il sous-performe mais accélère, mais sa dynamique relative s’améliore : {{"retournement possible" | keyword}} |

Le cycle théorique de rotation se lit ainsi :

{{"En reprise → En tête → Affaibli → En retard → En reprise."|keyword}}

Ce parcours est un modèle de lecture, pas une trajectoire obligatoire. Un secteur peut rester longtemps dans un quadrant, changer rapidement de direction ou ne pas suivre le cycle attendu.

### Les traînées

Chaque secteur est représenté par une traînée composée de {{"sept points"|keyword}}, espacés de {{"cinq séances"|keyword}} (environ 6 semaines). la traînée donne la direction et la vitesse : une traînée longue indique un mouvement rapide, une traînée courte un secteur stable, elle donne une indication de la trajectoire récente :

- une progression vers la droite traduit une amélioration de la force relative,
- une progression vers le haut traduit une amélioration du momentum relatif,
- un mouvement vers la gauche ou vers le bas traduit une détérioration de l’une de ces dimensions,
- une traînée qui tourne dans le sens antihoraire est une anomalie, signe d'un mouvement heurté.

Le dernier point, plus grand et accompagné du ticker, indique la position la plus récente. Les points précédents permettent de voir d’où vient le secteur et dans quelle direction il évolue.

La légende située sous le graphique indique le nombre de secteurs présents dans chacun des quatre quadrants.

### Ce qu'il faut retenir

| Situation                                                            | Lecture                                                                             |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Secteur qui entre dans « en reprise » puis traverse vers « en tête » | Meilleur signal de début de leadership                                              |
| Secteur « en tête » dont la traînée se courbe vers le bas            | Premier avertissement : le momentum faiblit avant que la performance ne se retourne |
| Secteur « en retard » qui remonte                                    | Début de retournement, à confirmer par le cadran et les rangs                       |
| Majorité des secteurs dans « en tête »                               | Marché large et porteur                                                             |
| Majorité dans « en retard »                                          | Marché sous pression généralisée                                                    |

Le RRG est {{"en avance"|keyword}} sur le cadran : le momentum change avant la performance cumulée.

## Lecture de la rotation : les secteurs qui entrent et qui sortent

Ce bloc compare le classement des secteurs leur rang sur {{"six mois"|keyword}} avec leur classement sur {{"un mois"|keyword}}.

Le rang `1` correspond au meilleur secteur en performance relative, un rang plus élevé correspond à une position moins favorable.

À côté de chaque secteur, la valeur « +6.6 pts (1M) » est son écart de performance contre SPY sur 1 mois.

Deux groupes sont affichés :

### Capitaux qui entrent

Cette colonne présente les secteurs qui ont gagné au moins deux places entre le classement à six mois et celui à un mois. Le rapport affiche au maximum les trois plus fortes progressions.

Exemple de lecture :

`10e → 1e  ▲9`

Le secteur est passé de la dixième place à la première, soit un gain de neuf rangs.

### Capitaux qui sortent

Cette colonne présente les secteurs qui ont perdu au moins deux places entre les deux horizons. Le rapport affiche au maximum les trois reculs les plus importants.

Exemple de lecture :

`4e → 10e  ▼6`

Le secteur est passé de la quatrième place à la dixième, soit une perte de six rangs.

Le terme « capitaux qui entrent/sortent » doit être compris ici comme une {{"lecture du déplacement du leadership relatif"|keyword}}. Il ne s’agit pas d’une mesure des souscriptions ou rachats de fonds.

### La phrase de synthèse

La phrase orange située en bas du bloc résume le déplacement entre les aiguilles 6 mois et 1 mois. Elle indique les secteurs associés aux deux directions, leurs phases et l’angle de rotation.

Si le déplacement est inférieur au seuil de 15°, le texte signale qu’aucune rotation nette n’est détectée et que le leadership reste autour du secteur désigné par l’aiguille rapide.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/rotation-sectorielle-enpied.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Rotation sectorielle">
    <img src="/images/market-dashboard/rotation-sectorielle-enpied.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Rotation sectorielle</em></figcaption>
</figure>

## Le tableau sectoriel détaillé

Le tableau rassemble les informations nécessaires pour comparer les onze secteurs ligne par ligne. Le tableau est trié par performance relative sur 1 mois, du meilleur au moins bon.

| Colonne | Signification |
|---|---|
| {{"Secteur"|keyword}} | Nom du secteur représenté par son ETF SPDR. |
| {{"Phase"|keyword}} | Phase de cycle attribuée au secteur. |
| {{"6 mois"|keyword}} | Performance relative du secteur par rapport au SPY sur 126 séances. |
| {{"3 mois"|keyword}} | Performance relative sur 63 séances. |
| {{"1 mois"|keyword}} | Performance relative sur 21 séances. |
| {{"1 semaine"|keyword}} | Performance relative sur 5 séances. |
| {{"Rang 6M → 1M"|keyword}} | Classement du secteur à six mois, puis à un mois, avec le nombre de rangs gagnés ou perdus. |
| {{"RRG"|keyword}} | Quadrant dans lequel se trouve le secteur sur le graphique RRG. |
| {{"Flux 1M"|keyword}}* | Proxy de la pression acheteuse ou vendeuse calculé sur les 21 dernières séances. |

Le tableau est classé de la meilleure à la moins bonne performance relative sur un mois. La colonne {{"1 mois"|keyword}} est mise en évidence pour faciliter le repérage du leadership à court terme.

### Lire les rangs

- `▲` : le secteur gagne des places dans le classement ;
- `▼` : le secteur perd des places ;
- `=` : son rang reste identique.

Le rang est relatif aux autres secteurs disponibles : un secteur peut gagner des places même si sa performance absolue est négative, dès lors qu’il baisse moins que les autres.

### Lire la colonne Flux (proxy)

C'est la {{"part nette du volume en dollars échangé les jours de hausse"|keyword}} sur 21 séances : (volume en dollars des jours de hausse − volume des jours de baisse) ÷ volume total. La jauge est pleine à ±40 %.

- Positif : les échanges se concentrent sur les séances de hausse (accumulation).
- Négatif : les échanges se concentrent sur les séances de baisse (distribution).

Le flux est représenté autour d’un axe central :

- barre vers la droite et valeur positive : davantage de volume en dollars a été associé aux séances de hausse,
- barre vers la gauche et valeur négative : davantage de volume en dollars a été associé aux séances de baisse,
- tiret : données de volume indisponibles.

{{"Important : ce flux est un proxy, ce n'est pas la collecte nette des ETF, ce n'est pas un flux réel d’investissement."|keyword}}, il n'est pas disponible dans les données gratuites. Le calcul multiplie le volume quotidien par le cours, puis affecte le signe de la variation de clôture de la séance. Il agrège ensuite ces montants sur 21 séances. Il ne connaît ni le sens des transactions individuelles, ni les créations/rachats de parts des ETF, ni les flux institutionnels.

## Les ratios RISK-ON / RISK-OFF

Les quatre cartes du bas examinent des rapports entre actifs ou paniers d’actifs. Elles complètent la lecture sectorielle en indiquant si le marché favorise plutôt les secteurs cycliques, les secteurs défensifs, la technologie ou les petites capitalisations.

Chaque carte présente :

- {{"le grand chiffre"|keyword}} est la variation du ratio sur un mois,
- {{"le badge"|keyword}}  {{"RISK-ON"|keyword}} ou {{"RISK-OFF"|keyword}},
- {{"le ratio qui monte"|keyword}} signifie que le numérateur surperforme : le marché prend du risque.
- une courbe d’évolution sur six mois,
- une moyenne mobile à 50 séances, tracée en gris.

Le ratio est considéré {{"RISK-ON"|keyword}} lorsque sa valeur actuelle est supérieure ou égale à sa moyenne mobile à 50 séances. Dans le cas contraire, il est considéré {{"RISK-OFF"|keyword}}.

| Ratio | Ce qu’il compare | Lecture générale |
|---|---|---|
| {{"Cycliques / Défensifs (paniers)"|keyword}} | Panier équipondéré de secteurs cycliques divisé par un panier équipondéré de secteurs défensifs. | Une hausse indique une préférence relative pour les secteurs cycliques, une baisse indique une préférence relative pour les secteurs défensifs. |
| {{"Conso. cyclique / Conso. de base"|keyword}} | ETF `XLY` divisé par `XLP`. | Mesure la préférence relative entre consommation discrétionnaire et consommation de base. |
| {{"Technologie / Services publics"|keyword}} | ETF `XLK` divisé par `XLU`. | Compare un secteur généralement plus sensible à la croissance et aux valorisations avec un secteur plus défensif. |
| {{"Petites / grandes cap. (IWM / SPY)"|keyword}} | ETF Russell 2000 `IWM` divisé par ETF S&P 500 `SPY`. | Une hausse indique une meilleure dynamique relative des petites capitalisations par rapport au S&P 500. |

Les paniers cycliques et défensifs sont constitués à partir des secteurs définis dans le cadran. Chaque série sectorielle est d’abord ramenée à une base commune, puis les valeurs du panier sont moyennées.

Les ratios sont rebasés à {{"100"|keyword}} sur la fenêtre graphique de six mois. La courbe colorée montre le ratio, la ligne grise représente sa moyenne mobile à 50 séances. Le pourcentage affiché en grand correspond à sa variation sur un mois, et non à sa valeur indicielle.

Un ratio badgé RISK-ON ne signifie pas que l’ensemble du marché est haussier. Il indique seulement que le rapport considéré se situe au-dessus de sa moyenne mobile à 50 séances.

{{"Lecture croisée :"|keyword}} Les quatre ratios sont généralement alignés. Quand ils divergent (par exemple IWM/SPY en RISK-ON mais les trois autres en RISK-OFF), le signal est ambigu et mérite de la prudence.

## Méthode de calcul et données utilisées

### Univers suivi

Le rapport utilise les onze ETF sectoriels SPDR suivants :

| Secteur | Symbole |
|---|---|
| Technologie | `XLK` |
| Finance | `XLF` |
| Santé | `XLV` |
| Énergie | `XLE` |
| Consommation cyclique | `XLY` |
| Consommation de base | `XLP` |
| Industrie | `XLI` |
| Matériaux | `XLB` |
| Services publics | `XLU` |
| Immobilier | `XLRE` |
| Communication | `XLC` |

Le S&P 500 (`SPY`) sert de référence pour les performances relatives et le RRG. L’ETF `IWM` est également chargé pour le ratio petites/grandes capitalisations.

### Source et historique

Les cours et volumes sont récupérés avec {{"Yahoo Finance via `yfinance`"|keyword}}, sur une fenêtre d’environ un an. Les cours sont demandés avec `auto_adjust=True`.

Le calcul du RRG et de sa traînée exige un historique minimal de {{"141 séances"|keyword}}. Le rapport doit également disposer du `SPY` et d’au moins six ETF sectoriels ayant un historique suffisant. Si ces conditions ne sont pas réunies, la construction du rapport est interrompue avec un message d’historique insuffisant.

La date affichée correspond à la dernière date de cotation exploitable dans les données reçues. Selon les instruments et la disponibilité de Yahoo Finance, les données peuvent être différées, incomplètes ou ne pas partager exactement le même calendrier de séances.

### Horizons utilisés

| Horizon | Nombre de séances |
|---|---:|
| 1 semaine | 5 |
| 1 mois | 21 |
| 3 mois | 63 |
| 6 mois | 126 |

Ces fenêtres sont exprimées en séances de marché, et non en jours calendaires.

## Comment lire la Rotation sectorielle dans la pratique ?

Pour obtenir une lecture cohérente, il est préférable de ne pas isoler un seul indicateur.

1. {{"Commencer par l’en-tête"|keyword}} : repérer le déplacement entre six mois et un mois, la phase actuelle et les secteurs qui dominent ou décrochent.
2. {{"Observer le cadran"|keyword}} : vérifier si le changement de direction des aiguilles est net et si leur cohérence est élevée ou faible. Un arc orange est-il présent ?
3. {{"Vérifier le RRG"|keyword}} : regarder si les secteurs gagnants sont en tête ou en reprise, et si les secteurs historiquement forts commencent à s’affaiblir.
4. {{"Confirmer avec les rangs"|keyword}} : identifier les secteurs qui gagnent réellement des places entre les horizons de six mois et d’un mois.
5. {{"Comparer avec les ratios"|keyword}} : déterminer si la dynamique favorise les cycliques, les défensifs, la technologie ou les petites capitalisations.
6. {{"Utiliser le flux comme information complémentaire"|keyword}} : il peut renforcer ou nuancer une lecture, mais ne doit pas être interprété comme une donnée officielle de collecte des ETF.

Une convergence entre plusieurs lectures renforce l’intérêt du signal. À l’inverse, des informations contradictoires peuvent traduire une phase de transition, un leadership étroit ou une rotation encore peu établie.

## Exemple de lecture - séance du 30 novembre 2026

Sur la capture fournie, le cadran indique un déplacement du leadership de {{"Santé"|keyword}} sur six mois vers {{"Finance"|keyword}} sur un mois, avec une rotation d’environ {{"47° dans le sens horaire"|keyword}}. La lecture proposée est donc un déplacement depuis une phase défensive vers le début du cycle.

Le classement relatif sur un mois fait ressortir notamment :

- {{"Communication"|keyword}} en tête avec `+12,7` points relatifs ;
- {{"Consommation cyclique"|keyword}} avec `+8,3` ;
- {{"Consommation de base"|keyword}} avec `+8,2` ;
- {{"Technologie"|keyword}} en dernière position avec `-9,5` ;
- {{"Énergie"|keyword}} avec `-4,7`.

La lecture des rangs montre des progressions marquées pour Communication (`10e → 1e`) et Consommation cyclique (`8e → 2e`), tandis qu’Énergie (`4e → 10e`) et Santé (`1e → 7e`) reculent dans le classement.

Le RRG affiche alors sept secteurs {{"En tête"|keyword}}, un {{"Affaibli"|keyword}}, un {{"En retard"|keyword}} et deux {{"En reprise"|keyword}}. Les ratios sont plus nuancés : le rapport Technologie / Services publics est en RISK-OFF, tandis que Consommation cyclique / Consommation de base et Petites / grandes capitalisations sont en RISK-ON.

Cet exemple montre pourquoi il est utile de croiser les panneaux : la rotation générale semble avancer vers une phase plus cyclique, mais tous les indicateurs ne confirment pas le même scénario avec la même intensité.

## Limites et précautions d’interprétation

- La roue du cycle économique est un {{"modèle simplifié"|keyword}} destiné à faciliter la lecture, pas une loi économique.
- Les performances sont relatives au `SPY` : elles ne décrivent pas à elles seules la performance absolue d’un secteur.
- Les aiguilles résument la distribution des performances relatives ; elles ne représentent pas des flux de capitaux mesurés.
- Le RRG est une approximation calculée à partir des cours disponibles dans le dashboard.
- Les entrées et sorties sont détectées à partir des changements de rang, pas à partir des flux de souscriptions ou de rachats.
- La colonne Flux est une approximation fondée sur le volume en dollars et le signe de la variation quotidienne de clôture.
- Les ratios risk-on/risk-off comparent des instruments précis et leur moyenne mobile ; ils ne constituent pas un verdict global sur le marché.
- Les résultats dépendent de la qualité, de la fréquence et de la disponibilité des données Yahoo Finance.

{{"Aucun indicateur de cet onglet ne constitue une recommandation d’investissement."|keyword}} Il s’agit d’outils d’observation et d’aide à l’analyse, à confronter au contexte macroéconomique, aux tendances de marché et à sa propre méthode de gestion du risque.
