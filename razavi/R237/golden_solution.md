# Golden Solution - R237

## Reference answer

Using the first-order DC bias approximation ($\lambda=0$), standard grounded NMOS bulks, and $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$ from Table 2.1 (`UO`, `TOX`),

$$
V_X=V_{GS1}=0.7\ \mathrm V+V_{ov1}\approx0.893\ \mathrm V,\qquad
V_{ovi}=\sqrt{\frac{2I_{REF}}{\mu_nC_{ox}(W/L)_i}}\quad(i=0,1).
$$

Both reference devices $M_0$ and $M_1$ (and thus matched $M_2$ when the output branch has sufficient headroom) are saturated for $V_{ov1}\le V_A\le V_X-V_{ov0}$. Here $V_{TH0}(V_A)$ is the threshold of $M_0$ including body effect. Substituting the endpoints into $V_b=V_A+V_{TH0}(V_A)+V_{ov0}$ gives

$$
V_{b,\min}=V_{ov1}+V_{TH0}(V_{ov1})+V_{ov0}\approx1.048\ \mathrm V,\qquad
V_{b,\max}=V_X+V_{TH0}(V_X-V_{ov0})\approx1.750\ \mathrm V.
$$

Including Table 2.1 $\lambda=0.1\ \mathrm{V^{-1}}$ shifts the bounds by less than $9\ \mathrm{mV}$ ($V_X\approx0.886$–$0.891\ \mathrm V$, $V_b\in[1.042,\ 1.742]\ \mathrm V$). With body effect omitted, the range is approximately 1.005–1.593 V.

## Grading notes

- +2: $V_X$ = 0.88–0.90 V and the range ≈ 1.05–1.75 V with body effect (±0.03 V each), from the conditions $V_{GS0} + (V_{GS1}-V_{TH1}) \le V_b \le V_{GS1} + V_{TH0}$.
- +1: body effect neglected (≈ 1.00–1.59 V) with the rest right, or one bound slipped.
- 0: correct conditions but sizes misassigned (e.g., $M_0$ taken as 20/0.5).
- -2 (asserted as fact): range limits swapped or the conditions written for the wrong devices (e.g., $V_b \ge V_{GS1} + V_{TH0}$), $V_X$ taken as $V_b$ or as $2V_{GS}$, or a single value of $V_b$ claimed as the only valid one.
