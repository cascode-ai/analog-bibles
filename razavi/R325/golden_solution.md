# Golden Solution - R325

## Reference answer

$$\omega_{-3\mathrm{dB}} \approx \frac{1}{R_{GS}C_{GS} + R_{GD}C_{GD} + R_{CL}C_L}$$

Let $b_1=R_{GS}C_{GS}+R_{GD}C_{GD}+R_{CL}C_L$. The estimate $1/b_1$ for the half-power angular frequency in $\mathrm{rad/s}$ is reliable when a stable dominant pole is well separated from the other poles and no nearby zero appreciably affects the magnitude.

For each resistance set $V_{in}=0$ and open the other capacitors.

- $R_{CL} = R_{out} = R_D \parallel \left\{r_O + [1 + (g_m + g_{mb})r_O]R_S\right\}$.
- $R_{GD} = R_G + R_{out}(1 + G_mR_G)$, where $G_m = \dfrac{g_mr_O}{r_O + [1 + (g_m + g_{mb})r_O]R_S}$ is the effective transconductance of the degenerated stage.
- $R_{GS} = \dfrac{R_G + R_S'}{1 + g_m'R_S'} = \dfrac{R_G[r_O + R_D + R_S(1 + g_{mb}r_O)] + R_S(r_O + R_D)}{r_O + R_D + R_S[1 + (g_m + g_{mb})r_O]}$, with $R_S' = R_S \parallel \dfrac{r_O + R_D}{1 + g_{mb}r_O}$ and $g_m' = \dfrac{g_mr_O}{r_O + R_D}$.
- Check ($\lambda = \gamma = 0$, i.e. $r_O \to \infty$, $g_{mb} = 0$): $R_{GS} = \dfrac{R_G + R_S}{1 + g_mR_S}$, $R_{GD} = R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G$, and $R_{CL} = R_D$.

Derivation sketch (test source $I_X$ across each capacitor; $i_{DS} = g_mV_{GS} - g_{mb}V_S + (V_D - V_S)/r_O$):

- $C_L$: output resistance at the drain with $V_G = 0$, giving $R_D$ in parallel with $r_O + [1 + (g_m + g_{mb})r_O]R_S$.
- $C_{GD}$: inject $I_X$ into G and out of D; $V_G = I_XR_G$ and $V_D = -R_{out}(I_X + G_mV_G)$, giving $R_{GD} = (V_G - V_D)/I_X$.
- $C_{GS}$: inject $I_X$ into G and out of S with $V_D = -R_Di_{DS}$; solving KCL at S and D gives $R_{GS}$ above ($r_O$ and $g_{mb}$ weaken the source bootstrapping).

## Grading notes

+2: ZVTC sum with the three resistances equivalent to the reference, including $r_O$ and $g_{mb}$ (e.g., $R_{CL} = R_D\parallel[r_O + (1+(g_m+g_{mb})r_O)R_S]$, $R_{GD} = R_G + R_{out}(1 + G_mR_G)$, correct $R_{GS}$), and the correct $\lambda = \gamma = 0$ limits. +1: two of the three resistances fully right and the third right except for one term (e.g., $g_{mb}$ missing in $R_{GS}$). 0: correct method but only the $\lambda = \gamma = 0$ resistances (no $r_O$, $g_{mb}$), or one resistance badly wrong. −2 (asserted as fact): ZVTC applied with capacitors shorted instead of opened, the −3-dB frequency taken as the sum of the individual $1/(RC)$ values, or $R_{CL} = R_D$ claimed exact with $r_O$ present and no comment.
