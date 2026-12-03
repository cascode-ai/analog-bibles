# Golden Solution - R172

## Reference answer

The allowable input common-mode range is approximately 1.23–2.32 V. For the square-law devices, $\beta=\mu C_{ox}(W/L)$ and $V_{ov1}\approx0.193$ V at $I_{SS}/2$.

$$V_{ov}=\sqrt{2I_D/\beta},\qquad V_X=V_{DD}-|V_{THP}|-\sqrt{2(I_{SS}/2)/\beta_p}\approx1.393\ \mathrm{V}.$$

Evaluate the body-effect threshold at the source voltage for each boundary.

| Limit | Condition at the boundary | Input common mode |
|---|---|---|
| Lower | $V_P=V_{ov,SS}=0.273$ V, $V_{TH1}(V_P)\approx0.761$ V | $V_P+V_{ov1}+V_{TH1}\approx1.23$ V |
| Upper | $V_P=V_X-V_{ov1}\approx1.200$ V, $V_{TH1}(V_P)\approx0.925$ V | $V_X+V_{TH1}\approx2.32$ V |

Neglecting body effect gives 1.17 V and 2.09 V.

## Grading notes

The two bounds have equal weight.

- +2: 1.22–1.24 V minimum and 2.30–2.33 V maximum with body effect, using $V_{GS1}+V_{ov,SS}$ and $V_{DD}-|V_{GS3}|+V_{TH1}$.
- +1: Body effect neglected (1.17 V and 2.09 V) with otherwise correct reasoning, or one slip.
- 0: One bound right.
- -2 (asserted as fact): Maximum set to $V_{DD}$ or $V_{DD}-|V_{THP}|+V_{TH}$ with load overdrive omitted, minimum found without tail headroom (about 0.89–0.95 V), or diode drop computed using $\mu_nC_{ox}$.
