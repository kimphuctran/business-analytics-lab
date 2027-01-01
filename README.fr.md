# Laboratoire d’analyse de données pour la gestion

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

**Cours** Business Analytics (BA) · **Enseignant** Kim-Phuc Tran · ENSAIT – Université de Lille, France

Les étudiants passent du diagnostic à la prévision puis à la décision à partir de cas du textile, de la distribution de mode et de la logistique industrielle.

[Ouvrir le laboratoire](https://kimphuctran.github.io/business-analytics-lab/?lang=fr). Pour travailler hors ligne, téléchargez le dépôt ou le fichier autonome `index.html` et ouvrez-le dans un navigateur récent. Aucun serveur ni module externe n’est nécessaire.

![Performance commerciale](assets/performance.jpg)

[Prévisions](assets/forecasting.jpg) · [Stocks](assets/inventory.jpg) · [Version mobile](assets/mobile.jpg)

## Peut-on gagner plus en réalisant moins de chiffre d’affaires ?

Une boutique vend 1 000 vestes à 80 € pièce. Si elle passe à 90 €, combien de ventes peut-elle perdre sans réduire son bénéfice ?

[![Avec une élasticité de 1,8, le passage de 80 € à 90 € fait baisser le chiffre d’affaires simulé de 80 000 € à 72 806 €. Le bénéfice passe de 30 000 € à 30 066 €.](teaching-figures/price-margin.fr.svg)](https://kimphuctran.github.io/HCLM-CAN-WE-TRUST-THE-NEXT-AI-UPDATE/figures/?lang=fr#price-margin)

Dans « Prix et valeur », réglez l’élasticité sur 1,8 puis sur 0,6. Observez comment la réaction des clients modifie le bénéfice.

[Voir la figure](https://kimphuctran.github.io/HCLM-CAN-WE-TRUST-THE-NEXT-AI-UPDATE/figures/?lang=fr#price-margin) · [Faire l’exercice](https://kimphuctran.github.io/business-analytics-lab/?lang=fr)

## Six ateliers

| Thème | Décision | Méthode |
|---|---|---|
| Performance | Quels produits et canaux créent de la valeur ? | Indicateurs, marge sur coûts variables et tendances |
| Prévision | Quelle demande anticiper ? | Évaluation à origine glissante, moyenne mobile, prévision naïve saisonnière et tendance linéaire |
| Clients | Quelle action proposer à chaque client ? | Segmentation RFM par règles |
| Prix | Quel prix concilie chiffre d’affaires et profit ? | Élasticité constante et analyse de marge |
| Stocks | Comment concilier disponibilité et coût ? | Demande simulée avec graine fixe et réapprovisionnement selon la position de stock |
| Fournisseurs | Quel poids donner aux coûts, à la qualité et aux délais ? | Analyse multicritère pondérée et sensibilité |

Modifiez les hypothèses, interprétez les indicateurs et graphiques recalculés, discutez des résultats et exportez-les en CSV. Les exercices et les formules se trouvent dans `docs/student-guide.md`. Les données pédagogiques sont entièrement simulées.

**Kim-Phuc Tran**, Maître de Conférences HDR, ENSAIT – Université de Lille.

## Vérification

Avec Node.js 18 ou ultérieur, lancez `node tests/models.test.js`. Les générateurs utilisent des graines fixes. Le test initial a couvert les six onglets, les réglages, la réinitialisation, l’export CSV et un écran de 390 px sans erreur JavaScript. Les captures proviennent de l’application. Les modèles simplifiés illustrent le cours sans fixer le volume horaire ou les modalités d’évaluation.
