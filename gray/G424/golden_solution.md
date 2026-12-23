# Golden Solution - G424

## Reference answer

CMIR ≈ 0.57 V to 1.98 V (exact 0.566 V to 1.983 V; originally 0.77 V to 2.18 V with 0.50-V input thresholds).

- Overdrives (unit $W/L_{\text{eff}} = 40\ \mu\text{m}/0.3\ \mu\text{m} = 400/3 \approx 133.3$): $V_{ov1} = V_{ov2} = \sqrt{2(2.0\ \text{mA})/[170\ \mu\text{A/V}^2 \cdot 10 \cdot (400/3)]} = 0.133$ V; $V_{ov5} = V_{ov6} = 0.133$ V (same $m$ and current); $|V_{ov1A}| = |V_{ov2A}| = \sqrt{2(2.4\ \text{mA})/[45\ \mu\text{A/V}^2 \cdot 24 \cdot (400/3)]} = 0.183$ V; $|V_{ov11}| = |V_{ov12}| = 0.183$ V.
- Lower limit: $M_5$ and $M_6$ reach the triode edge together when $V_{DS5} = V_{DS6} = V_{ov5}$: $V_{IC(\min)} = V_{t1} + V_{ov1} + V_{ov5} = 0.3 + 0.1328 + 0.1328 \approx 0.566\ \text{V} \approx 0.57$ V.
- Upper limit: $M_1$ enters triode when its gate is $V_{t1}$ above its drain, which sits at the source of $M_{1A}$: $V_{S1A} = V_{BiasC} + |V_{t1A}| + |V_{ov1A}| = 1.0 + 0.50 + 0.1826 \approx 1.683$ V (leaving $V_{SD11} = V_{DD} - V_{S1A} \approx 0.317\ \text{V} > |V_{ov11}| \approx 0.183$ V, so $M_{11}$ and $M_{12}$ stay active). Thus $V_{IC(\max)} = V_{S1A} + V_{t1} = 1.6826 + 0.3 \approx 1.983\ \text{V} \approx 1.98$ V.
- Lowering $V_{t1}$ by 0.2 V shifts the whole range down by 0.2 V without changing its width ($1.9826 - 0.5657 \approx 1.417\ \text{V} \approx 1.42$ V); the upper end drops from above $V_{DD}$ (2.18 V) to just below $V_{DD} = 2$ V.

## Grading notes

+2: ≈ 0.56–0.58 V to 1.97–2.00 V. +1: one limit right and the other off by a slip (e.g., overdrive 0.18 V instead of 0.133 V). 0: correct method with both limits shifted by a consistent error, or only one limit given. −2 (asserted as fact): unchanged CMIR claimed, the upper limit set by $V_{DD}$ minus a term unrelated to $M_1$ entering triode, or the threshold change applied in the wrong direction (range shifted up).
