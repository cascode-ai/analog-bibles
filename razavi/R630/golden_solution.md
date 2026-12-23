# Golden Solution - R630

## Reference answer

$I_{SS,\min} = \dfrac{4}{\mu_nC_{ox}(W/L)R_1^2} \approx \dfrac{2.99\times10^{4}\ \mathrm{A\,\Omega^2}}{(W/L)R_1^2}$ (e.g., $0.597\ \mathrm{mA} \approx 0.60\ \mathrm{mA}$ for $W/L = 50$, $R_1 = 1\ \mathrm{k\Omega}$).

Derivation:
- At the edge of oscillation the swings are small, so each differential pair operates around dc balance with $I_D = I_{SS}/2$ per transistor. Since every gate connects to a drain of the preceding stage, $V_G = V_D = V_{DD} - (I_{SS}/2)R_1$, so $V_{DS} = V_{GS} > V_{GS} - V_{TH}$ and $M_1$–$M_6$ all operate in saturation with $g_m = \sqrt{2\mu_nC_{ox}(W/L)(I_{SS}/2)} = \sqrt{\mu_nC_{ox}(W/L)I_{SS}}$.
- Following the interstage crossovers ($X \to G_4$, $Y \to G_3$; $D_3 \to G_6$, $D_4 \to G_5$) and straight feedback ($D_5 \to G_1$, $D_6 \to G_2$), the differential half circuit forms a three-stage inverting ring ($M_1 \to M_4 \to M_5$, with $M_2 \to M_3 \to M_6$ in opposite phase), giving net negative feedback at dc. Each stage has low-frequency gain $A_0 = g_mR_1$ and one dominant pole $\omega_0 = 1/(R_1C)$ at its output nodes; a three-stage ring needs $A_0 \ge 2$ ($60^\circ$ per stage at $\omega_{osc} = \sqrt3\,\omega_0$, $A_0^3/8 \ge 1$).
- $\sqrt{\mu_nC_{ox}(W/L)I_{SS}}\,R_1 \ge 2 \implies I_{SS} \ge 4/[\mu_nC_{ox}(W/L)R_1^2] \approx 2.99\times10^4\ \mathrm{A\,\Omega^2}/[(W/L)R_1^2]$.
- (Including $r_O = 2/(\lambda I_{SS})$, the condition is $g_m(R_1 \parallel r_O) \ge 2$, requiring slightly more current when $r_O \gg R_1$.)

## Grading notes

+2: $g_mR_1 \ge 2$ at equilibrium with $g_m$ evaluated at $I_{SS}/2$ per transistor, giving $I_{SS} \ge 4/[\mu_nC_{ox}(W/L)R_1^2] \approx 2.99\times10^{4}\ \mathrm{A\,\Omega^2}/[(W/L)R_1^2]$ (equivalent symbolic/numeric forms, or a version including $r_O$, accepted). +1: correct condition and $g_m$ with an algebra or arithmetic slip in the final expression. 0: correct condition $g_mR_1 \ge 2$ stated but not turned into a bound on $I_{SS}$. -2 (asserted as fact): per-stage gain requirement of 1, $\sqrt2$, or 8; $g_m$ computed with the full $I_{SS}$ in one transistor (giving $2/[\mu_nC_{ox}(W/L)R_1^2]$); or a bound based on the large-signal swing $I_{SS}R_1$ instead of the small-signal gain.
