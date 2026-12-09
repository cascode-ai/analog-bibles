# Golden Solution - R224

## Reference answer

In the first-order saturation model, neglect channel-length modulation and body effect in $M_1$–$M_4$ and retain the tail resistance $R_{SS}$. The CMRR is infinite in this approximation. The 1 mV threshold mismatch produces a dc output offset with magnitude $|V_X-V_Y|=1\ \mathrm{mV}$.

- The matched, saturated input devices have equal $V_{GS}$ at the common-mode bias. With $\lambda=0$ for $M_1$–$M_4$, each branch carries $I_D=I_{SS}/2=0.25\ \mathrm{mA}$.
- The PMOS loads have the same overdrive and $g_m=\sqrt{2\mu_pC_{ox}(W/L)I_D}$, so $g_{m3}=g_{m4}\simeq0.620\ \mathrm{mS}$. The offset follows from $V_X-V_Y=-(|V_{TH3}|-|V_{TH4}|)$.
- A common-mode input produces equal branch current increments and equal voltage increments across the equal load resistances. Thus $A_{CM-DM}=0$. The differential gain has magnitude $|A_{DM}|=g_{m1}/g_{m3}=\sqrt{\mu_n C_{ox}(W/L)_{1,2}/[\mu_p C_{ox}(W/L)_{3,4}]}\simeq4.18\ \mathrm{V/V}$.

With the full Table 2.1 Level 1 model, the mismatch produces a very large finite CMRR. For example, at $V_{in,CM}=1.5\ \mathrm{V}$, $\mathrm{CMRR}\simeq7.6\times10^5$ ($117.6\ \mathrm{dB}$). The finite value depends on the common-mode bias.

## Grading notes

- +2: Derives $A_{CM-DM}=0$ in the first-order model from equal load currents and transconductances, or obtains a very large finite CMRR by linearizing the Table 2.1 model about a specified operating point.
- +1: Correct conclusion with incomplete reasoning, including a qualitative explanation of the finite-CMRR mechanism.
- 0: Hedged answer with partly correct analysis.
- -2 if asserted as fact: Applies a fixed-$V_{SG}$ load mismatch formula such as $\Delta g_m/g_m=\Delta V/V_{ov}$ directly to the diode-connected loads without solving their bias.
