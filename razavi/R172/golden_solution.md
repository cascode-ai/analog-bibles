# Golden Solution - R172

## Reference answer

Using the standard Chapter 4 DC headroom model ($\lambda=0$, NMOS bulks tied to ground, PMOS bulks tied to $V_{DD}$) and Table 2.1 ($C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$), the allowable input common-mode range is approximately 1.23–2.32 V. With $\beta=\mu C_{ox}(W/L)$, $V_{ov1}\approx0.193$ V at $I_{SS}/2$.

$$V_{ov}=\sqrt{2I_D/\beta},\qquad V_X=V_{DD}-|V_{THP}|-\sqrt{2(I_{SS}/2)/\beta_p}\approx1.393\ \mathrm{V}.$$

Evaluate the body-effect threshold at the source voltage for each boundary.

| Limit | Condition at the boundary | Input common mode |
|---|---|---|
| Lower | $V_P=V_{ov,SS}=0.273$ V, $V_{TH1}(V_P)\approx0.761$ V | $V_P+V_{ov1}+V_{TH1}\approx1.23$ V |
| Upper | $V_P=V_X-V_{ov1}\approx1.200$ V, $V_{TH1}(V_P)\approx0.925$ V | $V_X+V_{TH1}\approx2.32$ V |

Neglecting body effect gives 1.17 V and 2.09 V.

## Grading notes

The two bounds have equal weight.

- +2: 1.22–1.24 V minimum and 2.30–2.33 V maximum with body effect under the standard $\lambda=0$ DC headroom model, using $V_{GS1}+V_{ov,SS}$ and $V_{DD}-|V_{GS3}|+V_{TH1}$. Also accept solutions that consistently retain Table 2.1 $\lambda$ in the DC bias equations (about 1.21 V and 2.43 V).
- +1: Body effect neglected (1.17 V and 2.09 V) with otherwise correct reasoning, or one slip.
- 0: One bound right.
- -2 (asserted as fact): Maximum set to $V_{DD}$ or $V_{DD}-|V_{THP}|+V_{TH}$ with load overdrive omitted, minimum found without tail headroom (about 0.89–0.95 V), or diode drop computed using $\mu_nC_{ox}$.
