# Gestionnaire de Portefeuilles

Le gestionnaire de portefeuilles est l'outil indispensable du trader afin de centraliser les achats les ventes, les gains les pertes et les coûts dans un tableau de bord de calcul du rendement réel de votre trading.

## Ouvrir le Gestionnaire de Portefeuilles

Ouvrir le gestionnaire de portefeuilles dans le {{ "Menu Monitoring" | keywordi }} -> {{ "Portefeuilles" | keywordi }}

<figure style="text-align: center;">
    <a href="/images/portfolio/menu.png" class="glightbox" data-gallery="galerie" title="Portfolio - Gestionnaire de Portefeuilles">
        <img src="/images/portfolio/menu.png" alt="Image 2"/>
    </a>
    <figcaption><em>Portfolio - Gestionnaire de Portefeuilles</em></figcaption>
</figure>

## Créer votre premier portefeuille

<figure style="text-align: center;">
    <a href="/images/portfolio/creer.png" class="glightbox" data-gallery="galerie" title="Portfolio - Gestionnaire de Portefeuilles">
        <img src="/images/portfolio/creer.png" alt="Image 2"/>
    </a>
    <figcaption><em>Créer votre premier portefeuille</em></figcaption>
</figure>

Si vous êtes positionné dans les Screeners remontez vers le répertoire {{ "_internal" |keywordi }} pour choisir le répertoire {{ "portfolios" | keywordi }} :

<figure style="text-align: center;">
    <a href="/images/portfolio/trouver.png" class="glightbox" data-gallery="galerie" title="Portfolio - Gestionnaire de Portefeuilles">
        <img src="/images/portfolio/trouver.png" alt="Image 2"/>
    </a>
    <figcaption><em>Trouvez le répertoire {{ "portfolios" | keywordi }}</em></figcaption>
</figure>

Sélectionnez ce répertoire, cliquez sur le bouton {{ "Enregistrer" | keywordi }} :

<figure style="text-align: center;">
    <a href="/images/portfolio/enregistrer.png" class="glightbox" data-gallery="galerie" title="Enregistrez votre premier portefeuille">
        <img src="/images/portfolio/enregistrer.png" alt="Image 2"/>
    </a>
    <figcaption><em>Enregistrez votre premier portefeuille</em></figcaption>
</figure>

La création de votre portefeuille est un succès :

<figure style="text-align: center;">
    <a href="/images/portfolio/creation-succes.png" class="glightbox" data-gallery="galerie" title="Enregistrez votre premier portefeuille">
        <img src="/images/portfolio/creation-succes.png" alt="Image 2"/>
    </a>
    <figcaption><em>Création succès</em></figcaption>
</figure>

## Tableau de bord

Le Gestionnaire de Portefeuilles, vous permet de consolider votre trading par la gestion rigoureuse de tous vos actes d'achats/ventes dans un Portefeuille qui centralise tous vos achats, vos ventes et calcule l'efficacité de vos trades.

Le Gestionnaire de Portefeuilles vous permet de gérer l'état exacte de vos trades :

Il consolide l'ensemble de vos achats et de vos ventes d'Actions, d'{{ "ETF, Forex, Crytos, Futures, etc." | keyword }}. Il comptabilise tout ça dans un tableau de bord qui vous permet de savoir exactement où vous en êtes.

Sans lui vous êtes perdu.

Je consolide tous mes achats/ventes dans le Onglet Transactions :

<figure style="text-align: center;">
    <a href="/images/portfolio/tableau-de-bord.png" class="glightbox" data-gallery="galerie" title="Enregistrez votre premier portefeuille">
        <img src="/images/portfolio/tableau-de-bord.png" alt="Image 2"/>
    </a>
    <figcaption><em>Le tableau de bord</em></figcaption>
</figure>

Avec de grandes indications :

- Le {{ "Solde Net Investi" | keywordi }} : Total de vos achats - Total de vos ventes
- La {{ "Valeur actuelle" | keywordi }} : La quantité de vos positions en cours x pris courant
- {{ "P&L Réalisé" | keywordi }} : Profits et Pertes (Profit and Loss) réalisé sur les positions clôturées
- {{ "P&L Non Réalisé" | keywordi }} : Profits et Pertes non réalisé sur les positions en cours
- {{ "P&L Total" | keywordi }} : Profits et Pertes totales
- {{ "Rendement" | keywordi }} : Le rendement total de votre portefeuille en temps réel

Le Bouton {{ "Actualiser les prix" | keywordi }} va chercher les prix courants pour actualiser toutes les données de votre portefeuille TradingInPython.

Le Onglet Positions calcule sur les transactions les potions en cours et les positions clôturées ainsi vous avez un bilan comptable réel de tous vos trades.

Le Onglet Rapport reprends tous c'est éléments dans un rapports que vous pouvez enregistrer au format texte.

## Enregistrer une transaction

Remplissez une Nouvelle transaction :

<figure style="text-align: center;">
    <a href="/images/portfolio/transaction.png" class="glightbox" data-gallery="galerie" title="Enregistrez votre premier portefeuille">
        <img src="/images/portfolio/transaction.png" alt="Transactions"/>
    </a>
    <figcaption><em>Portefeuille - Onglet Transaction</em></figcaption>
</figure>

- {{ "(1)" | keyword }} Type : cliquez Achat en vert et Vente en rouge selon que vous enregistrez un achat ou une vente
- {{ "(2)" | keyword }} Ticker : exemple Air Liquide le ticker est AI.PA vous le trouvez à de nombreux endroit dans la plateforme
- {{ "(3)" | keyword }} Quantité, Prix, Frais, ...

Cliquez sur Ajouter la transaction elle apparait dans {{ "Historique des transaction" | keywordi }}

N'oubliez pas les frais c'est très important pour connaitre la performance réelle de votre Portefeuille.

## Vos Positions

Le Onglet Positions vous montre vos positions actuelles avec les pertes et les profits que vous réalisez en ce moment mis à jour avec les valeurs actuelles du marché en temps réel.

Ainsi vous avez une vision synthétiques de votre portefeuille d'Actions ETF, forex, Futures etc...

Vous pouvez voir les positions clôturées avec les gains ou les pertes effectuées à l'instant 't' :

<figure style="text-align: center;">
    <a href="/images/portfolio/vos-positions.png" class="glightbox" data-gallery="galerie" title="Portefeuille - Onglet positions">
        <img src="/images/portfolio/vos-positions.png" alt="Positions"/>
    </a>
    <figcaption><em>Portefeuille - Onglet positions</em></figcaption>
</figure>

Cliquez sur la case à cocher {{"Position Ouvertes"|keywordi}} pour ne plus voir que les positions en cours.

Lors de votre routine, vous pouvez par exemple rendre compte de la progression de votre Portefeuille et de vos différentes positions.

### Positions ouvertes et rompu

Versions > v2.3.0

Un rompu, c'est la fraction d'action qui ne forme pas un titre entier lors d'une opération comme l'attribution gratuite : avec 1 action et une parité de 1 pour 10, cela vous donne droit à 0,1 action, que le courtier ne peut pas vous livrer et vous régler en espèces.

Des rompus peuvent donc apparaitre lors d'un {{"Split"|g_link}}, lorsqu'il vous est attribué une fraction d'action.

Le Portefeuille vous indique les dates et les splits pour les actions que vous détenez.

Il se peut donc que l'onglet des position ouvertes vous affiche des fractions d'action dans le cas où vous n'avez pas encore résolu les rompus.

<figure style="text-align: center;">
    <a href="/images/portfolio/rompus.png" class="glightbox" data-gallery="galerie" title="Portefeuille - Positions ouvertes - Rompu">
        <img src="/images/portfolio/rompus.png" alt="Positions"/>
    </a>
    <figcaption><em>Portefeuille - Positions ouvertes - Rompu</em></figcaption>
</figure>

Votre broker peut donc soit vous donner des actions soit vous les régler en espèces.

### Réglement d'un rompu

Si vous ne souhaitez plus voir ces fractions d'actions dans vos positions ouvertes, vous résolvez le rompu en {{"ajoutant une Transaction de vente"|keyword}} à la date approximative du Split et à la valeur que devra verser votre broker :

<figure style="text-align: center;">
    <a href="/images/portfolio/rompu-reglement.png" class="glightbox" data-gallery="galerie" title="Portefeuille - Positions ouvertes - Rompu réglement">
        <img src="/images/portfolio/rompu-reglement.png" alt="Positions"/>
    </a>
    <figcaption><em>Portefeuille - Positions ouvertes - Rompu réglement</em></figcaption>
</figure>

Ainsi vos performances seront plus justes.

## Vos Performances de trader

Pour les versions > v1.8.5 : le graphe des performances de votre portefeuille.

Vous pouvez suivre, jour après jour les performances de votre portefeuille en fonction de vos transactions, d'achat et de vente.

<figure style="text-align: center;">
    <a href="/images/portfolio/onglet-performances.png" class="glightbox" data-gallery="galerie" title="Portefeuille - Onglet Performances">
        <img src="/images/portfolio/onglet-performances.png" alt="Performances"/>
    </a>
    <figcaption><em>Portefeuille - Onglet Performances</em></figcaption>
</figure>

- {{"Graphe du haut"|keyword}} : il s'agit de votre capital investi en bleu et du prix sur le marché de vos titres détenus en vert.

Si vous gagnez, le vert est au dessus du bleu, par contre si vous perdez, le bleu est au dessus du vert.

- {{"Graphe du bas"|keyword}} : les P&L, les profits et pertes, si vous gagnez la courbe est en vert au dessus de la ligne zéro. Par contre si vous perdez la courbe est en rouge en dessous de zéro.

Ce sont vos performances de trader raisonné, en maintenant ces courbes dans le vert, vous montrez que vous prenez les bonnes décisions de trading.

Vous pouvez créer autant de portefeuilles fictifs que vous le souhaitez pour backtester vos stratégies. Regardez par exemple si vous aviez acheter telle ou telle action combien vous gagneriez ou perdriez aujourd'hui.

## Rapport statistiques

Un rapport complet sur votre portefeuille d'actions récapitule les statistiques globales, les positions en calculant le coût total des frais bancaires en incluant tout cela dans le rendement global.

<figure style="text-align: center;">
    <a href="/images/portfolio/onglet-rapport.png" class="glightbox" data-gallery="galerie" title="Portefeuille - Onglet Rapport">
        <img src="/images/portfolio/onglet-rapport.png" alt="Positions"/>
    </a>
    <figcaption><em>Portefeuille - Onglet Rapport</em></figcaption>
</figure>

## Portefeuille virtuel compte de démonstration

Le Gestionnaire de portefeuilles n'est pas lié à un courtier : il se construit uniquement à partir des transactions que vous saisissez.

Vous pouvez donc l'utiliser en mode "papier" pour enregistrer des achats et des ventes fictifs, avec la date, le prix et, si vous voulez un résultat réaliste, les frais que votre courtier aurait prélevés.

L'application {{"calcule comme pour un compte réel vos positions"|keyword}}, comme pour un compte de démonstration vous obtenez votre P&L Réalisé et latent et la courbe de vos performances.

C'est un excellent moyen de {{"tester une stratégie"|keywordi}} ou de vous entraîner à trader {{"sans risquer d'argent"|keyword}}.

Gardez en tête que les prix saisis sont ceux que vous choisissez : un portefeuille virtuel ne tient pas compte du glissement ({{"Slipage"|g_link}}) de prix ni de la liquidité réelle, et ses résultats seront souvent plus flatteurs que ceux d'un compte réel.

!!! note "Conseil pour créer votre portefeuille virtuel"
    L'application permet de choisir ou de créer plusieurs fichiers de transactions, créez un fichier séparé pour vore portefeuille virtuel, afin de **ne surtout pas mélanger les deux**.

## Open Software

Vous avez besoin d'ouvrir le capot de la machine pour comprendre exactement comment ça fonctionne, retrouvez le code Python du Gestionnaire de Portefeuille dans le GitHub de la solution <a href="https://www.trading-et-data-analyses.com/p/plateforme-de-trading-technique.html" target="_blank">TradingInPython</a> :

- <a href="https://github.com/SoDevLog/PyTrading/blob/main/TradingInPython/_internal/portfolios/portfolio.py" target="_blank">SoDevLog PyTrading/TradingInPython/portfolios/portfolio.py</a>
