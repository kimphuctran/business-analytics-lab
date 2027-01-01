# Practicum bedrijfsanalyse

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

**Vak** Business Analytics (BA) · **Docent** Kim-Phuc Tran · ENSAIT – Université de Lille, Frankrijk

Studenten gebruiken beschrijvende, voorspellende en voorschrijvende analyses bij beslissingen in de textielsector, de modedetailhandel en industriële toeleveringsketens.

[Open het practicum](https://kimphuctran.github.io/business-analytics-lab/?lang=nl). Download voor offline gebruik de repository of het afzonderlijke bestand `index.html` en open het in een recente browser. Er is geen server of extra software nodig.

![Verkoopprestaties](assets/performance.jpg)

[Prognoses](assets/forecasting.jpg) · [Voorraad](assets/inventory.jpg) · [Mobiele weergave](assets/mobile.jpg)

## Kan de winst stijgen als de omzet daalt?

Een winkel verkoopt 1.000 jassen voor € 80 per stuk. Hoeveel minder jassen mag de winkel verkopen bij een prijs van € 90 om evenveel winst te maken?

[![Bij een elasticiteit van 1,8 daalt de gesimuleerde omzet van € 80.000 naar € 72.806 als de prijs van € 80 naar € 90 gaat. De winst stijgt van € 30.000 naar € 30.066.](teaching-figures/price-margin.nl.svg)](https://kimphuctran.github.io/HCLM-CAN-WE-TRUST-THE-NEXT-AI-UPDATE/figures/?lang=nl#price-margin)

Open ‘Prijs en waarde’. Zet de elasticiteit op 1,8 en daarna op 0,6. Bekijk hoe de reactie van klanten de winst beïnvloedt.

[Bekijk de figuur](https://kimphuctran.github.io/HCLM-CAN-WE-TRUST-THE-NEXT-AI-UPDATE/figures/?lang=nl#price-margin) · [Probeer de oefening](https://kimphuctran.github.io/business-analytics-lab/?lang=nl)

## Zes practica

| Thema | Beslissing | Methode |
|---|---|---|
| Prestaties | Welk product of kanaal creëert waarde? | KPI’s, dekkingsbijdrage en trends |
| Prognose | Op welke vraag plannen we? | Voortschrijdende evaluatie, voortschrijdend gemiddelde, seizoensnaïeve voorspelling en lineaire trend |
| Klanten | Welke actie past bij welke klant? | Segmentatie met RFM-regels |
| Prijs | Welke prijs brengt omzet en winst in evenwicht? | Constante elasticiteit en margeanalyse |
| Voorraad | Hoe wegen we beschikbaarheid af tegen kosten? | Gesimuleerde vraag met vaste startwaarde en aanvulling op basis van de voorraadpositie |
| Leveranciers | Hoe wegen kosten, kwaliteit en levertijd mee? | Gewogen multicriteria-analyse en gevoeligheid |

Pas de aannames aan, interpreteer de bijgewerkte cijfers en grafieken, bespreek de uitkomsten en exporteer ze als CSV. Zie `docs/student-guide.md` voor oefeningen en formules. Alle lesgegevens zijn gesimuleerd.

**Kim-Phuc Tran**, Maître de Conférences HDR, ENSAIT – Université de Lille.

## Controle

Voer `node tests/models.test.js` uit met Node.js 18 of hoger. Voor simulaties zijn vaste startwaarden gebruikt. In de eerste browsertest werkten alle zes tabbladen, instellingen, reset, CSV-downloads en een mobiel scherm van 390 px zonder JavaScript-fouten. De afbeeldingen zijn echte schermafbeeldingen. De vereenvoudigde modellen illustreren de leerstof en leggen geen studiebelasting of beoordeling vast.
