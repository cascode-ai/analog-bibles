# Golden Solution - R038

## Reference answer

Let $r=C_1/C_2$ and let $t_1$ be the rising edge after settling. Neglect leakage, parasitics and $\lambda$ for the analytic sketch; $\mu_nC_{ox}(W/L)$ denotes channel strength. Initially $V_G=3\,\mathrm V$, $V_X=6\,\mathrm V$. Equal-charge loss gives

$$V_X=6\,\mathrm V-\Delta q(1/C_1+1/C_2),\qquad
V_{GS}=3\,\mathrm V-\Delta q/C_1.$$

Before the edge $V_{SB}=0$, so $V_{TH}=0.7\,\mathrm V$. For $r\le37/23$, saturation persists to the pre-edge limit $(3.7-2.3r)\,\mathrm V$. For $r>37/23$, triode begins at $(2.3-3.7/r)\,\mathrm V$ and X tends to 0 V.

Both capacitor voltages remain continuous at the edge, giving $\Delta V_X=+3\,\mathrm V$. The settled post-edge level is

$$V_X=\begin{cases}(6.7-2.3r)\,\mathrm V,&r\le37/23,\\3\,\mathrm V,&r>37/23.\end{cases}$$

It stays flat: the small-ratio branch has zero overdrive, while the large-ratio branch has $V_{DS}=0$. Equal capacitors give $6\to1.4\to4.4\,\mathrm V$. The table's $\lambda$ changes timing; parasitics/leakage can change bootstrap/hold.

![Discharge, bootstrap and hold](/q/R038/solution-vx.svg)

## Grading notes

- +2: pre-edge equal-charge discharge, correct ratio-dependent limit, +3 V bootstrap and zero-current hold; an explicitly stated equal-capacitor sketch is acceptable.
- +1: correct mechanism with one omitted condition.
- 0: levels without consistent charge balance.
- −2: reuse initial charges at the edge to obtain 9 V, or assign 5.32 V as the equal-capacitor result under these timing assumptions. Zero current need not mean cutoff.
