# Detailed solution - R325

**Approach:** The zero-value time-constant (ZVTC) method estimates $\omega_{-3\mathrm{dB}} \approx 1/\sum_j R_jC_j$, where $R_j$ is the driving-point resistance seen across capacitor $C_j$ with the main input zeroed and all other capacitors opened.

Let $p_k$ denote the poles. In the normalized denominator $D(s)=\prod_k(1-s/p_k)$, the linear term comes from selecting the $s$ term of one factor at a time. Thus the ZVTC sum gives $b_1=\sum_j R_jC_j=-\sum_k 1/p_k$. This equals $\sum_k 1/|p_k|$ only for negative real poles. The estimate $1/b_1$ for the half-power angular frequency in $\mathrm{rad/s}$ is reliable when a stable dominant pole is well separated from the other poles and no nearby zero appreciably affects the magnitude.

### Step 1 — Small-signal model with $r_O$ and $g_{mb}$

<!-- diagram: diagram-01.cir -->

Call the gate, source and drain (output) G, S and D. With $V_{in} = 0$, resistors $R_G$, $R_S$ and $R_D$ connect G, S and D to ac ground. Because the bulk is grounded ($v_{bs} = -V_S$) and $r_O$ bridges D and S, the total transistor drain-to-source current is

$$i_{DS} = g_m(V_G - V_S) - g_{mb}V_S + \frac{V_D - V_S}{r_O}.$$

Seen from the drain when no external test current enters S ($V_S = i_{DS}R_S$), this becomes

$$
\begin{aligned}
i_{DS}\left[1 + (g_m + g_{mb})R_S + \frac{R_S}{r_O}\right] &= g_mV_G + \frac{V_D}{r_O}\\
i_{DS} &= G_mV_G + \frac{V_D}{R_{deg}},
\end{aligned}
$$

where the degenerated transistor output resistance and effective transconductance are

$$R_{deg} = r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S, \qquad G_m = \frac{g_mr_O}{R_{deg}} = \frac{g_mr_O}{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S}.$$

### Step 2 — Resistance $R_{CL}$ seen by $C_L$

With $C_{GS}$ and $C_{GD}$ open, zero current flows through $R_G$, so $V_G = 0$ and the transistor presents resistance $R_{deg}$ from D to ground in parallel with $R_D$:

$$R_{CL} = R_{out} = R_D \parallel R_{deg} = R_D \parallel \left\{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S\right\}.$$

### Step 3 — Resistance $R_{GD}$ seen by $C_{GD}$

Open $C_{GS}$ and $C_L$, and place a test current source $I_X$ across the $C_{GD}$ port (injecting $I_X$ into G and drawing $I_X$ out of D). At G, all $I_X$ flows through $R_G$ to ground, giving $V_G = I_XR_G$. At D, summing currents leaving through $R_D$, the degenerated transistor ($G_mV_G + V_D/R_{deg}$), and the test source gives

$$
\begin{aligned}
\frac{V_D}{R_D} + G_mV_G + \frac{V_D}{R_{deg}} + I_X &= 0\\
V_D &= -R_{out}\left(I_X + G_mV_G\right) = -R_{out}I_X(1 + G_mR_G).
\end{aligned}
$$

Hence $V_X = V_G - V_D$ yields

$$R_{GD} = \frac{V_X}{I_X} = R_G + R_{out}(1 + G_mR_G),$$

where $R_{out}G_mR_G$ reflects Miller multiplication by the degenerated stage gain $G_mR_{out}$.

### Step 4 — Resistance $R_{GS}$ seen by $C_{GS}$

<!-- diagram: diagram-02.cir -->

Open $C_{GD}$ and $C_L$, and inject test current $I_X$ into G and out of S ($V_X = V_G - V_S$). Again $V_G = I_XR_G$. Because $C_{GD}$ and $C_L$ are open, all drain current comes through $R_D$, so $V_D = -R_Di_{DS}$. Substituting into $i_{DS}$ gives

$$
\begin{aligned}
i_{DS} &= g_m(V_G - V_S) - g_{mb}V_S - \frac{R_Di_{DS} + V_S}{r_O}\\
i_{DS}\,\frac{r_O + R_D}{r_O} &= g_mV_G - \left(g_m + g_{mb} + \frac{1}{r_O}\right)V_S\\
i_{DS} &= \frac{g_mr_OV_G - \left[1 + (g_m + g_{mb})r_O\right]V_S}{r_O + R_D}.
\end{aligned}
$$

At node S, KCL requires $i_{DS} = V_S/R_S + I_X$. Multiplying through by $R_S(r_O + R_D)$:

$$
\begin{aligned}
g_mr_OR_SV_G - \left[1 + (g_m + g_{mb})r_O\right]R_SV_S &= (r_O + R_D)V_S + (r_O + R_D)R_SI_X\\
V_S\,\underbrace{\left\{r_O + R_D + \left[1 + (g_m + g_{mb})r_O\right]R_S\right\}}_{\equiv\,N} &= g_mr_OR_SV_G - (r_O + R_D)R_SI_X .
\end{aligned}
$$

Computing $V_X = V_G - V_S$ with $N - g_mr_OR_S = r_O + R_D + R_S(1 + g_{mb}r_O)$ and $V_G = I_XR_G$:

$$R_{GS} = \frac{V_X}{I_X} = \frac{R_G\left[r_O + R_D + R_S(1 + g_{mb}r_O)\right] + R_S(r_O + R_D)}{r_O + R_D + R_S\left[1 + (g_m + g_{mb})r_O\right]}.$$

Dividing numerator and denominator by $(1 + g_{mb}r_O)(R_S + R_x)$ with $R_x = (r_O + R_D)/(1 + g_{mb}r_O)$ gives the compact form

$$R_{GS} = \frac{R_G + R_S'}{1 + g_m'R_S'},\qquad R_S' = R_S \parallel \frac{r_O + R_D}{1 + g_{mb}r_O},\qquad g_m' = \frac{g_mr_O}{r_O + R_D}.$$

Both finite $r_O$ and the body effect weaken the bootstrapping across $C_{GS}$ ($g_m' < g_m$ and $R_S' < R_S$).

### Step 5 — ZVTC bandwidth estimate

$$\omega_{-3\mathrm{dB}} \approx \frac{1}{R_{GS}C_{GS} + R_{GD}C_{GD} + R_{CL}C_L}$$

with $R_{CL}$, $R_{GD}$, and $R_{GS}$ given above.

### Step 6 — Limiting check ($\lambda = \gamma = 0$)

As $r_O \to \infty$ and $g_{mb} \to 0$:

- $R_{deg} \to \infty \implies R_{CL} \to R_D$;
- $G_m \to \dfrac{g_m}{1 + g_mR_S} \implies R_{GD} \to R_G + R_D\left(1 + \dfrac{g_mR_G}{1 + g_mR_S}\right) = R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G$;
- $R_S' \to R_S$ and $g_m' \to g_m \implies R_{GS} \to \dfrac{R_G + R_S}{1 + g_mR_S}$,

recovering the textbook $\lambda = \gamma = 0$ expressions.

### Result

$$\omega_{-3\mathrm{dB}} \approx \frac{1}{R_{GS}C_{GS} + R_{GD}C_{GD} + R_{CL}C_L}$$

- $R_{CL} = R_{out} = R_D \parallel \left\{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S\right\}$
- $R_{GD} = R_G + R_{out}(1 + G_mR_G)$, with $G_m = \dfrac{g_mr_O}{r_O + \left[1 + (g_m + g_{mb})r_O\right]R_S}$
- $R_{GS} = \dfrac{R_G\left[r_O + R_D + R_S(1 + g_{mb}r_O)\right] + R_S(r_O + R_D)}{r_O + R_D + R_S\left[1 + (g_m + g_{mb})r_O\right]} = \dfrac{R_G + R_S'}{1 + g_m'R_S'}$

**Common mistake:** Shorting the remaining capacitors instead of opening them when finding each zero-value resistance $R_j$.

**Common mistake:** Summing individual corner frequencies $\sum_j 1/(R_jC_j)$ instead of summing the time constants $\sum_j R_jC_j$.

**Common mistake:** Leaving $R_{CL} = R_D$ when $\lambda > 0$, or omitting $g_{mb}$ and $R_D/r_O$ loading when computing $R_{GS}$.
