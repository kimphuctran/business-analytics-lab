# Business Analytics Lab

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

**Course:** Business Analytics (BA) • **Instructor:** Kim-Phuc Tran • **Institution:** ENSAIT – Université de Lille, France

An interactive, browser-based laboratory accompanying the Business Analytics course. Students connect descriptive, predictive and prescriptive analytics with evidence-based managerial decisions in textile, fashion retail and industrial supply-chain contexts.

## Launch the laboratory

Open `index.html` in any modern browser (no server or external dependencies). **[Launch the interactive lab on GitHub Pages](https://kimphuctran.github.io/business-analytics-lab/)**. Alternatively, download the repository or the standalone HTML and open it offline.

## Can revenue fall while profit rises?

A shop sells 1,000 jackets at €80 each. If it raises the price to €90, how many sales can it afford to lose?

[![At an elasticity of 1.8, raising the price from €80 to €90 cuts simulated revenue from €80,000 to €72,806 while profit edges up from €30,000 to €30,066.](teaching-figures/price-margin.svg)](https://kimphuctran.github.io/HCLM-CAN-WE-TRUST-THE-NEXT-AI-UPDATE/figures/?lang=en#price-margin)

Open Pricing & value. Set elasticity to 1.8, then try 0.6. Watch how customers’ response changes the profit.

[View the figure](https://kimphuctran.github.io/HCLM-CAN-WE-TRUST-THE-NEXT-AI-UPDATE/figures/?lang=en#price-margin) · [Try the exercise](https://kimphuctran.github.io/business-analytics-lab/?lang=en)

## Interface preview

![Retail performance simulation](assets/performance.jpg)

[Demand forecasting screenshot](assets/forecasting.jpg) · [Inventory simulation screenshot](assets/inventory.jpg) · [Mobile screenshot](assets/mobile.jpg)

## Practical sessions

| Lab | Business question | Analytics technique |
|---|---|---|
| Performance | Which product/channel drives value? | KPIs, contribution margin and trend analysis |
| Forecasting | What demand should we plan for? | Rolling-origin evaluation, moving average, seasonal naïve, linear trend |
| Customers | Which customers should receive which action? | RFM-style rule-based segmentation |
| Pricing | Which price balances revenue and profit? | Constant-elasticity scenario and contribution analysis |
| Inventory | How should we trade off availability and cost? | Seeded demand, stock-position replenishment simulation |
| Suppliers | How do cost, quality and delivery affect sourcing decisions? | Weighted multi-criteria decision analysis and sensitivity |

Every lab includes a scenario, adjustable assumptions, recomputed metrics, visualization, interpretation, discussion questions and CSV export. See `docs/student-guide.md` for suggested exercises and formulas. All records are synthetic teaching data; no real customer, company or student records are included.

Instructor: **Kim-Phuc Tran**, Maître de Conférences HDR, ENSAIT – Université de Lille.

## Reproducibility and validation

Run `node tests/models.test.js` (Node.js 18+). Models have deterministic seeds where relevant. The initial browser smoke test exercised all six lab tabs, parameter updates, reset, CSV downloads, and a 390px mobile viewport with no JavaScript page errors. Screenshots are from the running HTML, not mockups.

The labs are a supplementary course companion; no formal hours or assessment structure are implied. The models are intentionally simplified and all results are illustrative.

## Project history

My teaching and research in 2016–2023 shaped the way I teach pricing decisions. In 2026–2027, I prepared and shared this lab so students could change the price of a jacket and see why revenue and profit can move in opposite directions.

— Kim Phuc Tran
