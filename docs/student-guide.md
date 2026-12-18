# Business Analytics (BA) — practical laboratory

**Instructor:** Kim-Phuc Tran, HDR  
**Teaching institution:** ENSAIT – Université de Lille, France

This companion lab takes students from data to decisions in industrial, textile, fashion retail and e-commerce settings. The six exercises are independent and may be used for demonstrations, guided practical work or project preparation. The suggested sequence is supplementary teaching material, not an official credit/hour or assessment specification.

## Workflow for every lab

1. Read the business question and assumptions.
2. Run the default scenario; record the KPIs and inspect the plot.
3. Change one parameter at a time; keep the seed unchanged for controlled comparisons.
4. Save the CSV and calculate at least one reported result independently.
5. Explain the business trade-off, assumptions, uncertainties and missing evidence.
6. Recommend a decision and define the evidence or approval required before acting.

| Practical | Concepts | Suggested deliverable |
|---|---|---|
| Retail performance | Contribution margin, KPIs, channel and product analysis | Product/channel comparison and promotion sensitivity |
| Demand forecasting | Trend, seasonality, baseline models, rolling one-step evaluation | Method comparison with MAE/WAPE at matched seeds |
| Customer segmentation | RFM and transparent rules | Segment profile, retention hypothesis and evaluation plan |
| Price and value | Constant-elasticity scenario and contribution economics | Profit curve; critique of demand assumptions |
| Inventory | Order-up-to policy, service level, cost | Policy comparison across target, lead time and seeds |
| Supplier selection | Multi-criteria scoring, eligibility constraints | Weight sensitivity and documented recommendation |

## Analytical specifications

### 1. Retail performance
Synthetic weekly rows for four products, three channels and 26 weeks. Revenue is quantity times discounted selling price. Contribution subtracts inflated variable costs; fixed costs are excluded. Channel/window filters select records, while the discount and cost sliders modify the accounting scenario. Volume is held fixed, so the results must not be interpreted as promotion lift.

### 2. Forecasting
48 weekly observations are generated using a linear trend, sinusoidal 12-week seasonality and seeded noise. Evaluation is rolling-origin one-step ahead over weeks 37–48: each prediction uses only historical observations up to the preceding week. Future forecasts use the full history, and forecasts depend on the chosen method. MAE = mean(abs(actual − forecast)); WAPE = sum(abs(actual − forecast))/sum(actual). Moving average is constant across the future horizon; seasonal naïve repeats the most recent cycle. Linear trend is estimated by ordinary least squares at each origin. A rolling one-step error is not an estimate of every multi-step error.

### 3. Customer segmentation
Synthetic features include customer ID, recency (days), purchase frequency and monetary value. The deterministic four-segment rule is shown in the app. A segment describes observed features, not intent or a causal treatment effect. All records are invented.

### 4. Pricing
Reference demand is 1,000 units at €80. The demand equation is Q(p)=1000(p/80)^(-e); profit is (p-c)Q(p)-F. Optimize over a finite grid from €50 to €140 in €2 increments. This is a hypothetical sensitivity model; it does not estimate elasticity from empirical experiments.

### 5. Inventory
Daily sequence: receive deliveries, observe demand, satisfy available demand, record lost sales, calculate inventory position and order to target. Orders arrive after the fixed lead time. Costs comprise €0.12 per end-of-day unit, €8 per lost unit and €12 per nonzero order; acquisition, capital and terminal-value effects are omitted. Fill rate counts units, not orders with service. The 90-day run begins at target stock with no outstanding replenishments. Multiple seeds are required to assess uncertainty.

### 6. Suppliers
Five synthetic candidates. Unit cost is a minimization criterion; quality and delivery are maximization criteria. Normalize each over all five candidates with min-max scaling; normalize stakeholder weights, using equal weights if all are zero. Derive weighted scores, apply a minimum quality threshold, and rank eligible suppliers. A recommendation is conditional on model inputs; actual procurement requires additional evidence and governance.

## Decision memo

For any scenario, submit a one-page memo: business question, baseline, alternatives, numerical comparison, sensitivity, data evidence, limitations, proposed action, approval and monitoring. Keep simulation values separate from real-world estimates.
