# Golden Solution - R154

## Reference answer

For input $v_{in1}-v_{in2}$ and output $v_X-v_Y$, the differential gain is about $-11.7$ V/V with $r_O$, and $-13.2$ V/V with its loading neglected.

In Fig. 4.11, $V_{in1}$ drives the gate of $M_1$ on the $X$ side, and $V_{in2}$ drives the gate of $M_2$ on the $Y$ side.

- Under standard grounded NMOS bulks and the small-input-swing approximation, the quiescent threshold is $V_{TH1}\approx0.756$ V (body effect included), so $V_{out,min}\approx V_{in,CM}-V_{TH1}=0.444$ V and the upper limit is $V_{DD}=3$ V. To achieve the maximum symmetric swing of part (a), center $V_{out,CM}=V_{DD}-R_DI_{SS}/2$ between these limits, giving $R_D=(V_{DD}-V_{out,min})/I_{SS}\approx5.11$ kΩ.
- From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$. At $I_D=I_{SS}/2=0.25$ mA, $g_m=\sqrt{2\mu_nC_{ox}(W/L)I_D}\approx2.59$ mS and $r_O\approx1/(\lambda I_D)=40$ kΩ. The differential half circuit gives $A_v=-g_m(R_D\parallel r_O)$, or $A_v=-g_mR_D$ for infinite $r_O$.
- Neglecting body effect gives $R_D=5.0$ kΩ and gain magnitudes of 11.5 with $r_O$ or 12.9 without its loading.

## Grading notes

- +2: $R_D\approx5.0$–$5.1$ kΩ from centering the output common-mode level between $V_{in,CM}-V_{TH}$ and $V_{DD}$, $g_m\approx2.59$ mS, and gain magnitude about 12.9–13.2 (or about 11.5–11.7 with $r_O=40$ kΩ).
- +1: Correct method with a slip in $R_D$ or $g_m$ (result within ±15%).
- 0: Correct gain formula $g_mR_D$ with $R_D$ undetermined or obtained from an unstated assumption.
- -2 (asserted as fact): Finding $R_D$ by a wrong criterion such as $R_DI_{SS}/2$ equal to the full swing ($R_D\approx10$ kΩ, gain about 26), calculating $g_m$ with the full tail current (gain about 18), or using $g_mR_D/2$ for the differential gain.
