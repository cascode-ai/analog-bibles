# Golden Solution - R224

## Reference answer

The CMRR is infinite in the stated small-signal model. The 1 mV threshold mismatch produces a dc output offset with magnitude $|V_X-V_Y|=1\ \mathrm{mV}$.

- The matched, saturated input devices have equal $V_{GS}$ at the common-mode bias. With $\lambda=0$ for $M_1$–$M_4$, each branch carries $I_D=I_{SS}/2=0.25\ \mathrm{mA}$.
- The PMOS loads have the same overdrive and $g_m=\sqrt{2\mu_pC_{ox}(W/L)I_D}$, so $g_{m3}=g_{m4}\simeq0.620\ \mathrm{mS}$. The offset follows from $V_X-V_Y=-(|V_{TH3}|-|V_{TH4}|)$.
- A common-mode input produces equal branch current increments and equal voltage increments across the equal load resistances. Thus $A_{CM-DM}=0$. The differential gain has magnitude $|A_{DM}|=g_{m1}/g_{m3}=\sqrt{\mu_n C_{ox}(W/L)_{1,2}/[\mu_p C_{ox}(W/L)_{3,4}]}\simeq4.18\ \mathrm{V/V}$.

## Grading notes

- +2: Infinite CMRR, or extremely large CMRR limited only by second-order effects, with the explanation that equal currents give equal load transconductances independent of threshold.
- +1: Correct conclusion with incomplete reasoning, or a very large finite CMRR based on a correctly argued second-order effect.
- 0: Hedged answer with partly correct analysis.
- -2 if asserted as fact: A finite CMRR obtained by treating the 1 mV threshold mismatch as a load transconductance mismatch, for example using $\Delta g_m/g_m=\Delta V/V_{ov}$ to obtain roughly 85,000–110,000, or as a load-resistance mismatch.
