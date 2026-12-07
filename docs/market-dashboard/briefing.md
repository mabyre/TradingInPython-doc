## Comprendre le régime de marché avant de prendre position

Sur un desk de trading à Wall Street, avant de chercher une opportunité d'achat ou de vente, on commence par répondre à une question beaucoup plus importante : {{"dans quel type de marché sommes-nous en train d'évoluer ?"|keyword}}

Un marché haussier n'est pas nécessairement un marché sain. Les grands indices peuvent progresser alors que la majorité des actions recule. La volatilité peut diminuer, mais le marché du crédit peut envoyer des signaux de tension. Certains secteurs peuvent continuer à monter tandis que les investisseurs délaissent progressivement les activités les plus sensibles à la croissance économique.

C'est précisément le problème auquel répond le premier onglet {{"Briefing"|keyword}} du tableau de bord des marchés financiers de TradingInPython.

Son objectif est de synthétiser plusieurs dimensions du marché pour établir un diagnostic global : sa direction, la qualité de sa participation, son niveau de risque, les secteurs qui prennent le leadership et les événements susceptibles de provoquer de la volatilité.

Il ne s'agit pas de prédire le prochain mouvement du CAC 40 ou du S&P 500. Il s'agit de comprendre l'environnement dans lequel nous devons prendre nos décisions de trading.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/briefing.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Briefing">
    <img src="/images/market-dashboard/briefing.png" alt="TradingInPython - Tableau de bord des marchés - Briefing"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Briefing</em></figcaption>
</figure>

## Le régime de marché : la synthèse du diagnostic

La première information à regarder est le bandeau supérieur intitulé {{"Régime de marché"|keyword}}.

C'est la conclusion générale du Briefing. Elle synthétise trois dimensions fondamentales :

- {{"Direction"|keyword}} : les grands indices sont-ils majoritairement haussiers ou baissiers ?
- {{"Participation"|keyword}} : le mouvement est-il partagé par une majorité d'actions ?
- {{"Risque"|keyword}} : les conditions de marché sont-elles favorables ou sous tension ?

Ces trois piliers reçoivent chacun une note de -1, 0 ou +1.

Deux autres dimensions viennent compléter l'analyse :

- {{"Leadership"|keyword}} : quels secteurs attirent les capitaux ?
- {{"Catalyseurs"|keyword}} : quels événements ou échéances peuvent perturber les marchés ?

Une distinction importante : le leadership et les catalyseurs ne modifient pas directement le régime calculé. Ils permettent plutôt d'affiner l'interprétation et d'adapter le plan de jeu.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/briefing-synthese.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Briefing la synthèse">
    <img src="/images/market-dashboard/briefing-synthese.png" alt="Briefing la synthèse"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Briefing la synthèse</em></figcaption>
</figure>

### Les sept régimes possibles

TradingInPython identifie sept configurations :

| Régime | Lecture du marché | Attitude envisagée |
| --- | --- | --- |
| Haussier sain | Direction positive, bonne participation et risque maîtrisé. | Suivre la tendance, acheter les replis, taille normale. |
| Haussier à confirmer | Les indices montent, mais tous les signaux ne suivent pas. | Exiger des confirmations, taille mesurée. |
| Haussier étroit | La hausse repose sur une participation insuffisante. | Privilégier les leaders, réduire la taille et éviter de poursuivre les cassures. |
| Transition | Aucun biais directionnel suffisamment établi. | Réduire la taille, rester sélectif et privilégier les niveaux clés. |
| Correction | Les indices sont sous pression, sans stress extrême. | Prudence à l'achat, surveiller les résistances. |
| Risk-off | La tendance baissière s'accompagne de tensions sur le risque. | Réduire l'exposition, protéger le capital et resserrer les stops. |
| Capitulation possible | Marché baissier, participation faible et stress extrême. | Surveiller les configurations de capitulation, avec une taille réduite. |

Le résultat ne repose donc pas sur une simple moyenne des cinq piliers. Il suit une logique conditionnelle.

Par exemple, une tendance haussière accompagnée d'une participation étroite n'est pas considérée comme un marché haussier sain. De même, une tendance baissière associée à une participation faible et à un stress extrême peut être classée en capitulation possible.

{{"C'est une distinction essentielle : le marché donne parfois l'impression de monter ou de baisser, mais sa structure interne peut raconter une autre histoire."|keyword}}

## Direction : que font réellement les grands indices ?

La première carte mesure la direction générale des marchés actions.

TradingInPython observe huit grands indices internationaux :

- S&P 500
- Nasdaq
- Dow Jones
- CAC 40
- DAX
- FTSE 100
- Nikkei 225
- Hang Seng

Pour chaque indice, le programme compare le dernier cours de clôture à deux moyennes mobiles :

- MM50 : moyenne mobile des 50 dernières séances
- MM200 : moyenne mobile des 200 dernières séances.

La classification est la suivante :

| Situation | Interprétation |
| --- | --- |
| Cours supérieur à MM50 et MM200 | Tendance haussière |
| Cours inférieur à MM50 et MM200 | Tendance baissière |
| Cours situé entre les deux moyennes | Tendance neutre |

Le grand indicateur numérique indique combien d'indices sont actuellement en tendance haussière.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/direction.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Direction">
    <img src="/images/market-dashboard/direction.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Direction</em></figcaption>
</figure>

### Pourquoi le seuil de 70 % est-il important ?

Pour que le programme considère que le marché est globalement haussier ou baissier il faut qu'au moins 70 % des indices suivis présentent le même régime.

Avec huit indices, cela représente six indices.

Si six indices ou davantage sont haussiers, le pilier Direction devient {{"HAUSSIER"|keyword}}. Si six ou davantage sont baissiers, il devient {{"BAISSIER"|keyword}}. Dans les autres situations, il reste {{"MIXTE"|keyword}}.

Cette règle évite de donner trop d'importance à un mouvement isolé.

### Lire les informations de la carte

La courbe rouge ou verte représente l'évolution du S&P 500 sur environ six mois.

Sous cette courbe, chaque indice dispose de deux performances :

- {{"1 jour"|keyword}} : évolution de la dernière séance
- {{"1 mois"|keyword}} : évolution sur environ 21 séances de Bourse

De plus, les pastilles colorées indiquent la classification par rapport aux moyennes mobiles.

Il faut donc distinguer deux choses : un indice peut progresser sur la dernière séance tout en restant dans une tendance baissière de moyen terme.

{{"Lecture de trader :"|keyword}} je regarde d'abord la répartition des tendances. Une hausse ponctuelle ne suffit jamais à inverser un diagnostic construit sur les moyennes mobiles.

## Participation : combien d'actions participent réellement au mouvement ?

C'est une des informations les plus importantes du Briefing.

En analyse technique, on parle de *Market Breadth*, ou largeur du marché.

Imaginons que le S&P 500 progresse de 2 % en quelques séances. Cette hausse peut être portée par seulement quelques grandes capitalisations, tandis que des centaines d'autres actions restent sous leurs moyennes mobiles.

Dans ce cas, l'indice donne une impression de solidité qui ne correspond pas nécessairement à l'ensemble du marché.

La Participation répond à la question :

{{"La hausse est-elle réellement partagée par les actions qui composent notre univers de suivi ?"|keyword}}

<figure style="text-align: center;">
  <a href="/images/market-dashboard/participation.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Participation">
    <img src="/images/market-dashboard/participation.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Participation</em></figcaption>
</figure>

### Le pourcentage de titres au-dessus de la MM50

Le premier indicateur mesure la proportion de titres dont le cours de clôture est supérieur à leur moyenne mobile à 50 séances.

Quelques repères utilisés par TradingInPython :

| Pourcentage au-dessus de MM50 | Interprétation |
| --- | --- |
| 60 % ou plus | Participation large |
| Entre 40 et 60 % | Participation intermédiaire |
| 40 % ou moins | Participation faible |

Cette mesure est particulièrement intéressante pour identifier la qualité d'un mouvement à court et moyen terme.

Si seulement 30 ou 35 % des titres sont au-dessus de leur MM50, cela signifie que la majorité de l'univers suivi reste sous cette moyenne.

### Le pourcentage de titres au-dessus de la MM200

Le même calcul est effectué avec la moyenne mobile à 200 séances.

La MM200 donne une vision plus long terme de la structure du marché.

TradingInPython utilise les repères suivants :

- 55 % ou davantage : participation longue favorable
- entre 45 et 55 % : situation intermédiaire
- 45 % ou moins : participation longue faible

Une faiblesse simultanée des pourcentages au-dessus des MM50 et MM200 révèle un marché dont la structure interne est fragile.

### Plus-hauts et plus-bas sur 52 semaines

Cet indicateur compare le nombre de titres inscrivant un nouveau plus-haut à celui des titres inscrivant un nouveau plus-bas sur environ 52 semaines.

La différence est particulièrement intéressante :

- davantage de nouveaux plus-hauts : amélioration de la largeur du marché
- davantage de nouveaux plus-bas : détérioration de la structure interne.

Le tableau affiche le solde entre ces deux populations.

### Hausses et baisses de la dernière séance

On retrouve également le nombre de titres en hausse et en baisse sur la dernière séance.

C'est une photographie très courte du marché.

Une majorité de titres en hausse indique que la séance est positive au-delà des seuls indices majeurs. Mais il faut rester prudent : une seule séance ne suffit pas à établir une tendance durable.

### Équipondéré contre pondéré : RSP / SPY

Voilà un autre indicateur très intéressant.

Le S&P 500 classique est pondéré par capitalisation boursière : les plus grandes entreprises ont donc une influence beaucoup plus importante sur son évolution.

À l'inverse, le RSP (Invesco S&P 500 Equal Weight ETF) donne un poids comparable aux différentes sociétés de l'indice.

La comparaison de leurs performances permet de répondre à la question :

{{"Les grandes capitalisations portent-elles seules le marché, ou les autres entreprises participent-elles également à la hausse ?"|keyword}}

Un écart positif en faveur du RSP indique une participation plus équilibrée.

### Petites capitalisations contre grandes capitalisations : IWM / SPY

Le dernier indicateur compare le Russell 2000, représenté par l'ETF IWM, au S&P 500 représenté par SPY.

Il permet de savoir si les petites capitalisations participent elles aussi au mouvement.

Une surperformance des petites capitalisations peut témoigner d'un élargissement de la participation et d'un regain d'appétit pour le risque.

### Comment le verdict Participation est-il calculé ?

Le score repose sur quatre composantes :

1. Le pourcentage de titres au-dessus de la MM50.
2. Le pourcentage de titres au-dessus de la MM200.
3. Le solde des plus-hauts et plus-bas sur 52 semaines, rapporté à l'univers analysé.
4. L'écart de performance entre l'équipondéré et le pondéré.

Chaque composante reçoit une note de -1, 0 ou +1.

La somme permet d'obtenir le verdict :

- {{"LARGE"|keyword}} : total d'au moins +2
- {{"ÉTROITE"|keyword}} : total inférieur ou égal à -2
- {{"MITIGÉE"|keyword}} : résultat intermédiaire

Il faut disposer d'au moins deux composantes exploitables pour calculer le score.

Les hausses/baisses quotidiennes, la progression de la largeur sur cinq séances et la comparaison petites/grandes capitalisations sont également affichées. Elles apportent du contexte, mais ne rentrent pas directement dans ce calcul à quatre composantes.

{{"Lecture de trader :"|keyword}} une hausse des indices accompagnée d'une participation faible doit immédiatement éveiller notre méfiance. Ce type de configuration peut précéder une dégradation plus générale du marché.

## Risque : mesurer la tension derrière les mouvements de prix

Un marché peut être hésitant sans être dangereux. À l'inverse, un marché qui semble relativement stable peut présenter des signes de tension dans les instruments de couverture ou sur le marché obligataire.

Le pilier Risque cherche à identifier ces changements.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/risque.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Risque">
    <img src="/images/market-dashboard/risque.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Risque</em></figcaption>
</figure>

### Le VIX : le thermomètre de la volatilité

Le VIX mesure la volatilité implicite anticipée par les options sur le S&P 500.

On le surnomme souvent l'indice de la peur.

Dans TradingInPython on distingue quatre zones :

| Niveau du VIX | Zone |
| --- | --- |
| Inférieur à 15 | Calme |
| De 15 à moins de 20 | Normal |
| De 20 à moins de 30 | Tendu |
| 30 ou davantage | Panique |

Il faut aussi regarder sa variation récente.

Une hausse rapide du VIX peut indiquer que les intervenants achètent davantage de protection contre les mouvements baissiers. Une baisse traduit généralement un apaisement de cette demande de protection.

!!! note "Attention"
    Un VIX élevé ne signifie pas automatiquement que le marché va baisser. Il indique avant tout que les options intègrent davantage de volatilité anticipée.

### VIX / VIX 3 mois : la structure à terme

Cet indicateur compare la volatilité de court terme à celle attendue sur un horizon plus éloigné.

Deux configurations sont particulièrement intéressantes :

- {{"Contango"|keyword}} : le VIX est relativement inférieur au VIX à trois mois. C'est généralement une structure compatible avec un environnement plus calme.
- {{"Backwardation"|keyword}} : le VIX dépasse le VIX à trois mois. La volatilité de court terme devient plus chère, ce qui traduit une tension immédiate.

TradingInPython utilise un ratio inférieur ou égal à 0,90 comme repère favorable, et un ratio égal ou supérieur à 1 comme seuil de backwardation.

Une valeur intermédiaire doit être considérée avec davantage de nuance.

### VVIX : la volatilité de la volatilité

Le VVIX mesure la volatilité implicite des options sur le VIX.

Autrement dit, il ne mesure pas directement la volatilité des actions : il mesure à quel point les intervenants anticipent des variations de la volatilité elle-même.

Une hausse importante du VVIX peut signaler une nervosité accrue sur le marché des options.

Les repères utilisés sont :

- moins de 85 : situation relativement calme
- de 85 à moins de 110 : vigilance
- 110 ou davantage : stress élevé

### Prime de variance

TradingInPython compare le VIX à la volatilité réalisée du S&P 500 sur les 20 dernières séances.

La différence permet d'apprécier l'écart entre la volatilité implicite et la volatilité effectivement observée.

Une prime négative signifie que la volatilité implicite est inférieure à la volatilité réalisée.

Dans la logique du programme, cela signifie que le marché peut sous-évaluer le risque par rapport aux mouvements effectivement constatés.

### Le crédit : HYG / IEF

Pour observer le comportement des investisseurs face au risque de crédit on regarde le marché obligataire, le ratio {{"HYG / IEF"|keyword}} compare deux catégories d'obligations américaines :

- {{"HYG (High Yield Corporate Bonds)"|keyword}} : ETF composé d'obligations d'entreprises à haut rendement, mais présentant un risque de crédit plus élevé. Ces obligations sont souvent appelées *High Yield* ou *Junk Bonds*.
- {{"IEF (7-10 Year Treasury Bonds)"|keyword}} : ETF composé d'obligations du Trésor américain dont les échéances se situent entre 7 et 10 ans. Elles constituent une référence pour les placements obligataires considérés comme moins risqués.

Lorsque les investisseurs sont confiants dans la situation économique, ils acceptent généralement plus facilement de détenir des obligations d'entreprises présentant un risque de défaut plus élevé, en contrepartie d'un rendement supérieur.

À l'inverse, lorsque les inquiétudes augmentent, ils peuvent réduire leur exposition aux obligations High Yield et privilégier les obligations souveraines américaines.

Le ratio permet ainsi d'observer indirectement l'évolution de l'appétit pour le risque sur le marché obligataire.

| Évolution du ratio | Interprétation |
| --- | --- |
| Ratio en hausse | HYG surperforme IEF. L'appétit pour le risque s'améliore. |
| Ratio stable | Pas de changement significatif dans la préférence des investisseurs. |
| Ratio en baisse | HYG sous-performe IEF. Les investisseurs deviennent plus prudents. |

Lorsque ce ratio se détériore, les obligations d'entreprises risquées perdent relativement de la valeur par rapport aux obligations souveraines.

Cela peut traduire une augmentation de l'{{"aversion au risque"|keyword}} et une {{"dégradation des conditions de crédit"|keyword}}.

Dans {{"TradingInPython"|keyword}}, la carte affiche la variation du ratio sur environ un mois (1 m).

| Variation mensuelle | Interprétation |
| --- | --- |
| +2,0 % | Amélioration sensible de l'appétit pour le risque. |
| +0,5 % | Amélioration modérée. |
| 0,0 % | Stabilité relative du marché du crédit. |
| -0,5 % | Premiers signes de détérioration. |
| -1,0 % | Sous-performance plus marquée des obligations High Yield. |
| -2,0 % | Détérioration importante, nécessitant une attention particulière. |

L'importance du mouvement doit également être appréciée par rapport à la volatilité historique du ratio.

!!! note "Attention"
    Le ratio HYG / IEF ne mesure pas directement les spreads de crédit. Il s'agit d'un indicateur de performance relative entre deux ETF obligataires. Les variations des taux d'intérêt et les différences de sensibilité aux taux des deux fonds peuvent également influencer son évolution.

### Fear & Greed et Put/Call

Deux indicateurs complètent cette lecture :

{{"CNN Fear & Greed"|keyword}}

Cet indicateur synthétise plusieurs dimensions du sentiment des investisseurs sur une échelle de 0 à 100.

Une valeur faible traduit la peur. Une valeur élevée traduit l'avidité.

TradingInPython considère notamment un score inférieur à 25 comme un signal de peur extrême.

{{"Cboe Put/Call Ratio"|keyword}}

Ce ratio compare le volume des options Put à celui des options Call.

Une hausse importante du ratio peut révéler une demande accrue de protection ou des anticipations baissières.

Le seuil de 1,20 est utilisé comme repère de protection importante.

### Pourquoi le verdict Risque peut-il être différent du VIX ?

Le verdict global Risque ne dépend pas uniquement du niveau du VIX.

Le programme agrège sept composantes :

- niveau du VIX,
- évolution du VIX sur cinq séances,
- structure à terme du VIX,
- VVIX,
- SKEW,
- prime de variance,
- comportement relatif du crédit.

Les données disponibles reçoivent des notes de -1, 0 ou +1. Le score nécessite au moins trois composantes exploitables.

La somme permet de déterminer si le risque est considéré comme calme, tendu ou intermédiaire.

Le drapeau {{"Stress extrême"|keyword}} est, lui, calculé séparément. Il peut être activé par un VIX élevé, une backwardation suffisamment marquée, une peur extrême ou un Put/Call particulièrement élevé.

C'est pourquoi un verdict {{"VIGILANCE"|keyword}} peut parfaitement coexister avec un indicateur {{"Stress extrême : OUI"|keyword}}.

L'un représente une synthèse de plusieurs facteurs, l'autre signale qu'au moins un seuil critique a été franchi.

## Leadership : où va réellement l'argent ?

Le pilier Leadership s'intéresse aux {{"rotations sectorielles"}}.

Il ne suffit pas de savoir si le marché progresse ou recule. Il est également important d'identifier les secteurs qui surperforment.

En Bourse, les rotations sectorielles peuvent révéler un changement de comportement des investisseurs avant même qu'une tendance générale des indices soit clairement établie.

{{"TradingInPython"|keyword}} répartit les secteurs américains en deux grandes catégories.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/leadership.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Leadership">
    <img src="/images/market-dashboard/leadership.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Leadership</em></figcaption>
</figure>

### Les secteurs cycliques

Ils sont généralement plus sensibles à la croissance économique et à l'évolution de la demande :

- Technologie
- Consommation cyclique
- Industrie
- Finance
- Matériaux
- Communication

### Les secteurs défensifs

Ils sont traditionnellement considérés comme plus résistants aux ralentissements économiques :

- Consommation de base
- Santé
- Services publics
- Immobilier

Le programme calcule la performance moyenne de chaque groupe sur environ un mois.

Il compare ensuite les deux résultats.

| Écart cycliques - défensifs | Verdict |
| --- | --- |
| Supérieur ou égal à +1 point | Offensif |
| Entre -1 et +1 point | Mixte |
| Inférieur ou égal à -1 point | Défensif |

Un leadership offensif indique une meilleure performance des secteurs sensibles à la croissance.

Un leadership défensif indique au contraire que les secteurs traditionnellement plus résistants prennent l'avantage.

### Le classement des secteurs

La partie gauche de la carte présente les trois meilleurs et les trois moins bons secteurs américains sur un mois.

Les barres permettent de visualiser immédiatement les écarts de performance.

La partie droite présente :

- la performance moyenne des secteurs cycliques
- la performance moyenne des secteurs défensifs
- l'écart entre les deux groupes

Elle affiche également les variations quotidiennes du pétrole, de l'or et de l'argent.

Ces dernières apportent un éclairage complémentaire sur les marchés des matières premières, mais ne participent pas au calcul du score Leadership.

{{"Lecture de trader :"|keyword}} lorsque les indices se maintiennent mais que les secteurs défensifs prennent nettement le dessus, je considère qu'il s'agit d'un signal de prudence. Les investisseurs peuvent commencer à privilégier la protection plutôt que la recherche de performance.

## Catalyseurs : surveiller les événements susceptibles de déplacer les marchés

La dernière carte concerne le calendrier et l'activité des grandes places financières.

Elle répond à deux questions :

- Quelles places boursières sont actuellement ouvertes ?
- Quels événements importants sont susceptibles d'intervenir dans les prochains jours ?

<figure style="text-align: center;">
  <a href="/images/market-dashboard/catalyseur.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Catalyseur">
    <img src="/images/market-dashboard/catalyseur.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Catalyseur</em></figcaption>
</figure>

### Les horaires des marchés

TradingInPython affiche les informations de quatre grandes places :

- Tokyo,
- Paris,
- Londres,
- New York.

Chaque marché est accompagné de son état : ouvert, en pause ou fermé, ainsi que du temps restant avant son ouverture ou sa fermeture.

C'est un élément pratique pour situer le marché dans la journée internationale.

Les horaires ont leur importance : l'arrivée des intervenants européens, l'ouverture de Wall Street ou la clôture américaine peuvent modifier la liquidité et le comportement des indices.

### Les événements des sept prochains jours

Le calendrier présente les événements économiques et certaines échéances de marché.

Il peut notamment intégrer :

- les annonces macroéconomiques
- les événements de politique monétaire
- les échéances liées aux marchés d'options
- certaines échéances particulières comme les expirations simultanées de contrats.

Les événements importants sont mis en évidence.

Le verdict Catalyseurs suit une règle simple :

| Situation | Verdict |
| --- | --- |
| Événement important aujourd'hui | Chargé |
| Événement dans les deux prochains jours | À surveiller |
| Aucun événement proche | Léger |

Il s'agit d'un indicateur de calendrier et non d'une prévision de l'impact de l'événement.

Une annonce de banque centrale peut provoquer une forte réaction, mais elle peut également être parfaitement anticipée par les marchés.

{{"Lecture de trader :"|keyword}} je ne prends jamais une position importante sans regarder ce qui figure au calendrier. Une configuration technique intéressante juste avant une annonce majeure peut présenter un rapport risque/rendement très différent de celui observé en séance normale.

!!! warning "Les évenements du Calendrier"
    Pour remplir le calendrier c'est une procédure spéciale, vous devez **exécuter le script** :

    - https://github.com/SoDevLog/PyTrading/blob/main/TradingInPython/_internal/market_calendar/macro_calendar.py

    Pour ce faire utiliser le Script runner :
    
    - [Script runner](../script-interpreter/interface.md)

## Divergences et points d'attention : les signaux à ne pas ignorer

C'est la dernière partie du Briefing, et probablement l'une des plus intéressantes pour un trader expérimenté.

Les marchés financiers ne sont pas toujours cohérents.

Un indice peut progresser alors que sa participation se détériore. La volatilité peut augmenter malgré une hausse des cours. Les secteurs défensifs peuvent surperformer alors que les grands indices restent orientés à la hausse.

Ces contradictions sont appelées des {{"divergences"|keyword}}.

Le programme recherche automatiquement plusieurs situations :

- Des indices proches de leurs plus-hauts annuels alors que la participation reste faible.
- Une dégradation de la largeur du marché malgré une direction haussière.
- Une hausse reposant principalement sur les grandes capitalisations.
- Une augmentation du VIX alors que les principaux indices progressent.
- Un leadership défensif malgré des indices haussiers.
- Une backwardation du VIX révélant une tension de court terme.
- Une détérioration du crédit alors que les indices sont haussiers.
- Une prime de variance négative dans un marché haussier.
- Une situation de peur extrême sur le Fear & Greed.

Tous ces éléments ne signalent pas nécessairement un retournement immédiat. Ils constituent des alertes qui méritent une investigation supplémentaire.

<figure style="text-align: center;">
  <a href="/images/market-dashboard/divergence.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Divergence">
    <img src="/images/market-dashboard/divergence.png"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Divergence</em></figcaption>
</figure>

### Pourquoi la peur extrême mérite une attention particulière ?

Un sentiment de peur extrême peut accompagner une phase de capitulation.

Les investisseurs réduisent leurs positions, les ventes s'accélèrent et la volatilité peut augmenter fortement.

Mais il faut faire attention à un piège classique : {{"un marché très pessimiste n'est pas automatiquement un marché qui a terminé de baisser."|keyword}}

La peur extrême devient particulièrement intéressante lorsque d'autres signaux commencent à s'améliorer : stabilisation des cours, reprise de la largeur du marché, diminution de la volatilité ou retour des acheteurs.

C'est la convergence de plusieurs informations qui peut faire émerger une véritable opportunité.

## Le calcul du régime final : la logique décisionnelle

Le régime de marché affiché dans le bandeau supérieur n'est pas obtenu en additionnant les cinq piliers du Briefing.

{{"TradingInPython utilise trois piliers décisionnels et deux piliers complémentaires."|keyword}}

Les trois piliers décisionnels sont :

- {{"Direction (D)"|keyword}} : orientation générale des grands indices.
- {{"Participation (P)"|keyword}} : qualité de la participation des actions au mouvement.
- {{"Risque (R)"|keyword}} : niveau de tension sur les marchés financiers.

Chacun reçoit une note :

| Note | Signification |
| ---: | --- |
| -1 | Défavorable |
| 0 | Neutre ou intermédiaire |
| +1 | Favorable |

Les deux autres piliers, Leadership et Catalyseurs, ne participent pas directement au calcul du régime. Ils servent à nuancer le diagnostic et à adapter le plan de jeu.

### Une décision en deux temps

Le programme examine d'abord la direction générale du marché.

C'est le point de départ de toute la logique.

{{"Premier cas : la direction est haussière (D = +1)."|keyword}}

Le marché est orienté positivement. Le programme cherche alors à savoir si cette hausse est suffisamment solide.

| Participation | Risque | Régime final |
| --- | --- | --- |
| Large (+1) | Calme (+1) | {{"HAUSSIER SAIN"|keyword}} |
| Large (+1) | Vigilance (0) | {{"HAUSSIER SAIN"|keyword}} |
| Large (+1) | Tendu (-1) | {{"HAUSSIER À CONFIRMER"|keyword}} |
| Mitigée (0) | Quelconque | {{"HAUSSIER À CONFIRMER"|keyword}} |
| Étroite (-1) | Quelconque | {{"HAUSSIER ÉTROIT"|keyword}} |

La logique est simple :

- Une hausse accompagnée d'une large participation et d'un risque maîtrisé est considérée comme saine.
- Une hausse dont la participation est mitigée, ou dont le risque est tendu, nécessite des confirmations.
- Une hausse avec une participation étroite est considérée comme fragile, quelle que soit la note du risque.

{{"Deuxième cas : la direction est baissière (D = -1)."|keyword}}

Le programme cherche maintenant à distinguer une simple correction d'une situation de stress plus importante.

| Participation | Risque | Stress extrême | Régime final |
| --- | --- | --- | --- |
| Étroite (-1) | Quelconque | Oui | {{"CAPITULATION POSSIBLE"|keyword}} |
| Quelconque | Tendu (-1) | Non | {{"RISK-OFF"|keyword}} |
| Quelconque | Calme ou vigilance | Non | {{"CORRECTION"|keyword}} |
| Autres configurations sans stress extrême | Calme ou vigilance | Non | {{"CORRECTION"|keyword}} |

La distinction importante concerne la capitulation.

Une tendance baissière ne suffit pas pour parler de capitulation. Il faut également une participation étroite et la présence d'au moins un signal de stress extrême.

Le stress extrême peut être détecté à partir de plusieurs éléments :

- VIX supérieur ou égal à 30
- ratio VIX / VIX 3 mois supérieur ou égal à 1,05
- CNN Fear & Greed inférieur à 25
- Put/Call total Cboe supérieur ou égal à 1,20

Si le risque est tendu sans réunir les conditions de capitulation, le régime devient RISK-OFF.

Dans les autres cas, il reste CORRECTION.

{{"Troisième cas : la direction est mixte (D = 0)."|keyword}}

C'est le cas le plus simple : le régime final devient systématiquement {{"TRANSITION"|keyword}}.

Même si la participation est large, ou si le risque est tendu, le programme considère qu'il n'existe pas de direction générale suffisamment affirmée pour classer le marché dans l'une des autres configurations.

### Arbre de décision simplifié

On peut résumer l'ensemble de la logique de la manière suivante :

<figure style="text-align: center;">
  <a href="/images/market-dashboard/regime-décisionnel.png" class="glightbox" data-gallery="galerie" title="TradingInPython - Tableau de bord des marchés - Briefing">
    <img src="/images/market-dashboard/regime-décisionnel.png" alt="Briefing"/>
  </a>
  <figcaption><em>TradingInPython - Tableau de bord des marchés - Briefing</em></figcaption>
</figure>

### Que se passe-t-il lorsqu'une donnée est indisponible ?

Il existe également une règle importante dans le code.

Lorsqu'un pilier ne peut pas être calculé, sa valeur est `None`. Pour la décision finale, le programme assimile cette valeur à zéro.

Autrement dit, une donnée indisponible ne constitue ni un signal favorable ni un signal défavorable.

Cela permet au Briefing de continuer à fonctionner même lorsque certaines sources ne répondent pas.

Attention cependant : une donnée absente ne signifie pas que le marché est réellement neutre. Cela signifie simplement que le programme ne dispose pas de suffisamment d'informations pour attribuer un signal à ce pilier.

### Pourquoi Leadership et Catalyseurs ne changent-ils pas le régime ?

C'est un choix volontaire dans l'architecture du Briefing.

Le régime doit rester fondé sur trois dimensions structurelles :

- La direction des indices.
- La participation du marché.
- Le niveau de risque.

Le Leadership et les Catalyseurs apportent une lecture complémentaire.

Par exemple, un marché peut être classé HAUSSIER SAIN tout en présentant un leadership défensif. Le régime reste haussier sain selon les trois critères décisionnels, mais l'analyste dispose d'une information supplémentaire pour modérer son exposition.

De la même manière, un calendrier économique chargé ne transforme pas automatiquement un marché haussier en marché baissier. Il indique simplement que les prochaines séances nécessitent davantage de prudence.

### Application au Briefing du 30 novembre 2026

Prenons les résultats affichés dans notre exemple :

| Pilier | Verdict | Note |
| --- | --- | ---: |
| Direction | Mixte | 0 |
| Participation | Mitigée | 0 |
| Risque | Vigilance | 0 |
| Leadership | Défensif | -1 |
| Catalyseurs | Chargé | -1 |

Le calcul du régime ne prend en compte que les trois premières lignes.

- Direction : 0 (Mixte)
- Participation : 0 (Mitigée)
- Risque : 0 (Vigilance)

La règle décisionnelle est alors immédiate : lorsque la direction
est mixte (D = 0), le régime final est automatiquement {{"TRANSITION"|keyword}}.

Le Leadership défensif et les Catalyseurs chargés ne modifient pas ce résultat. Ils renforcent néanmoins le diagnostic de prudence.

Le plan de jeu proposé est :

*Pas de biais net : réduire la taille, rester sélectif, privilégier les niveaux clés.*

### À retenir

Le régime final ne cherche pas à mesurer si tous les indicateurs sont simultanément positifs ou négatifs.

Il cherche à identifier la configuration dominante du marché en donnant la priorité à trois questions :

1. Dans quelle direction évoluent les grands indices ?
2. Cette évolution est-elle partagée par une majorité de titres ?
3. Le niveau de risque permet-il de suivre ce mouvement dans de bonnes conditions ?

{{"C'est la combinaison de ces trois réponses qui détermine le régime de marché."|keyword}}

!!! danger "Donc ATTENTION"
    Actuellement, une donnée Risque indisponible est assimilée à zéro. Ainsi, avec une direction haussière et une participation large, un risque indisponible peut conduire à HAUSSIER SAIN. Ce comportement est cohérent avec la règle de neutralisation choisie, envisager à terme un statut supplémentaire RÉGIME PROVISOIRE lorsqu'un pilier décisionnel essentiel manque. Cela éviterait de confondre absence de signal et confirmation réelle.

## Exemple de lecture : que nous apprend le Briefing du 30 novembre 2026 ?

Prenons la capture d'écran affichée en haut de la page.

Le régime détecté est {{"TRANSITION"|keyword}}.

Ce verdict mérite d'être décomposé.

### Direction : une structure encore fragile

Un seul indice sur huit est en tendance haussière au regard des MM50 et MM200.

La direction est donc classée MIXTE.

Cela ne signifie pas que les huit indices évoluent latéralement. Cela signifie que leur répartition ne satisfait pas les conditions nécessaires pour qualifier la tendance générale de haussière ou de baissière.

### Participation : une amélioration qui reste insuffisante

Seulement 38 % des titres suivis se trouvent au-dessus de leur MM50.

Le pourcentage tombe à 34 % au-dessus de la MM200.

Ces valeurs traduisent une structure interne encore fragile.

Certains éléments sont néanmoins plus encourageants :

- 214 actions en hausse contre 107 en baisse sur la séance
- progression de la largeur de marché de 9 points sur cinq séances
- avantage de 6,1 points pour l'équipondéré par rapport au pondéré
- avantage de 3 points pour les petites capitalisations par rapport aux grandes.

Il existe donc une amélioration récente de la participation, mais elle n'est pas encore suffisante pour considérer le marché comme largement haussier.

### Risque : une détente partielle, mais pas de retour au calme

Le VIX se situe à 23,5, dans la zone de tension.

Sa baisse de 11,9 % sur cinq séances constitue un élément positif : la volatilité se détend.

Mais d'autres informations imposent de rester prudent :

- VIX / VIX 3 mois : 0,98
- VVIX : 108
- prime de variance : -8,5 points
- performance mensuelle relative du crédit HYG / IEF : -1,5 %
- CNN Fear & Greed : 25
- Put/Call Cboe : 0,83

Le verdict global reste VIGILANCE.

Le drapeau de stress extrême rappelle que la peur des investisseurs doit être surveillée. Le score Fear & Greed est affiché arrondi, son seuil de déclenchement est testé sur la valeur brute.

### Leadership : les investisseurs privilégient les défensifs

La performance moyenne des secteurs cycliques est de -1,21 % sur un mois.

Celle des secteurs défensifs atteint +4,23 %.

L'écart est de -5,4 points.

C'est un signal défensif assez marqué.

Les secteurs de la consommation de base, de l'immobilier et de la communication affichent des performances positives dans le classement, alors que la technologie et l'énergie sont particulièrement faibles.

La rotation sectorielle ne confirme donc pas un environnement favorable à la prise de risque.

### Catalyseurs : un calendrier chargé

Le calendrier affiche notamment un communiqué de la Fed dans les événements de la journée, ainsi que d'autres échéances dans les jours suivants.

Le pilier Catalyseurs est donc classé CHARGÉ.

La présence d'un événement important augmente le risque de mouvements rapides et parfois difficiles à anticiper.

### Pourquoi le régime final est-il TRANSITION ?

C'est ici que l'architecture du Briefing prend tout son sens.

La direction est MIXTE. Le calcul du régime aboutit donc à TRANSITION, même si les autres piliers apportent des informations complémentaires.

La participation reste mitigée, le risque appelle à la vigilance, le leadership est défensif et les catalyseurs sont chargés.

Le message opérationnel est clair :

{{"Pas de biais net : réduire la taille, rester sélectif, privilégier les niveaux clés."|keyword}}

Un trader n'a aucune obligation d'être constamment positionné. Savoir réduire son exposition lorsque le marché manque de cohérence est aussi une décision de trading.

## Comment utiliser le Briefing dans sa routine quotidienne ?

Il faut prendre quelques minutes chaque matin et suivre systématiquement le même ordre de lecture :

{{"Première étape : regarder le régime de marché."|keyword}}

Le bandeau donne le diagnostic initial et le plan de jeu suggéré.

{{"Deuxième étape : vérifier la direction et la participation."|keyword}}

Il faut déterminer si les indices et les actions évoluent réellement dans le même sens.

Une hausse des indices avec une participation étroite n'a pas la même signification qu'une hausse accompagnée d'une majorité de titres au-dessus de leurs moyennes mobiles.

{{"Troisième étape : contrôler le risque."|keyword}}

Le VIX, le crédit et les indicateurs de sentiment permettent d'évaluer si les conditions de marché deviennent plus difficiles.

{{"Quatrième étape : observer le leadership sectoriel."|keyword}}

Il faut identifier les secteurs qui attirent les capitaux et ceux qui commencent à décrocher.

{{"Cinquième étape : consulter les catalyseurs et les divergences."|keyword}}

Avant de construire une stratégie, il faut savoir si un événement important approche et identifier les contradictions entre les différentes composantes du marché.

Le Briefing constitue ainsi une première étape avant d'utiliser les autres onglets du tableau de bord : Participation, Risque, Actions, Europe, Sentiment & Positionnement ou Macro.

## Conclusion : trader le marché que l'on a, pas celui que l'on voudrait avoir

Le Briefing a été conçu pour éviter une erreur fréquente en trading : prendre une décision à partir d'un seul graphique ou d'un seul indicateur.

Le prix est important, mais il ne raconte pas toute l'histoire.

La largeur du marché révèle si le mouvement est partagé. La volatilité et le crédit permettent d'évaluer les tensions. Les rotations sectorielles montrent les préférences des investisseurs. Le calendrier permet d'anticiper les moments où le marché risque de devenir plus instable.

En combinant ces informations, {{"TradingInPython"|keyword}} propose une lecture structurée de l'environnement boursier.

Il ne remplace ni l'analyse technique d'un titre, ni une stratégie de trading, ni la gestion du risque individuelle.

Il répond à une question préalable :

{{"Est-ce que les conditions générales du marché sont suffisamment favorables pour prendre des risques, ou faut-il au contraire ralentir et attendre de meilleures configurations ?"|keyword}}

C'est toute la philosophie de ce premier onglet : comprendre le marché avant de chercher à le battre.

*Les seuils utilisés dans le Briefing sont paramétrables et constituent des repères de travail. Les données proviennent des différentes sources exploitées par le tableau de bord, notamment Yahoo Finance, et peuvent être différées ou indisponibles. L'univers de participation dépend de la liste de suivi configurée dans TradingInPython. Ces indicateurs ne constituent pas des recommandations d'investissement.*
