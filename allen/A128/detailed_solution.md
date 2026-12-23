# Detailed solution - A128

Every circuit in [Fig. 1] is a common-source inverting stage whose small-signal voltage gain equals minus the input transconductance divided by the total output conductance:

$$
A_v = -\frac{g_{m,\text{in}}}{G_{\text{out}}}, \qquad |A_v| = \frac{g_{m,\text{in}}}{G_{\text{out}}}.
$$

Two physical facts rank the six circuits without extensive calculation:

1. **Load connection (diode-connected vs. current-source):** In a diode-connected load (gate tied to drain), $v_{\text{out}}$ directly modulates the load's $v_{gs}$ ($|v_{gs}| = |v_{\text{out}}|$), so the load adds a large, transconductance-sized conductance ($g_m + g_{ds}$, or $g_m + g_{mbs} + g_{ds}$ when its source is at $v_{\text{out}}$) to $G_{\text{out}}$. In a current-source load, both the load's gate (at a dc bias) and its source (at $V_{DD}$ or ground) are at ac ground with only its drain connected to $v_{\text{out}}$, so $v_{gs} = v_{bs} = 0$ and the load contributes only its small output conductance $g_{ds}$.
2. **Input device type:** With equal $W/L$ and bias current $I$, the n-channel transistor has the larger transconductance because $K'_N = 2K'_P$.

### Step 1 — Common small-signal device parameters

Using the first-order saturation small-signal relations $g_m \approx \sqrt{2K'(W/L)I}$ and $g_{ds} \approx \lambda I$ with equal $W/L$, equal dc bias current $I$, $K'_N = 2K'_P$, and $\lambda_N = \lambda_P = \lambda$:

$$
g_{mN} = \sqrt{2}\,g_{mP}, \qquad g_{dsN} = g_{dsP} \approx \lambda I \ll g_m.
$$

In all six circuits, the input transistor has its source and bulk tied to the same supply rail (ground for n-channel M1, $V_{DD}$ for p-channel M2), so the input device experiences no body effect ($v_{bs,\text{in}} = 0$) and contributes $g_{ds,\text{in}} \approx \lambda I$ to $G_{\text{out}}$.

### Step 2 — Output conductance of each load

Reading [Fig. 1] (n-channel bulks at ground, p-channel bulks at $V_{DD}$):

- **Circuit 1:** n-channel input M1; diode-connected n-channel load M2 with gate and drain at $V_{DD}$ (ac ground) and source at $v_{\text{out}}$. Since $v_{gs2} = v_{bs2} = v_{ds2} = -v_{\text{out}}$, M2 loads the output with $G_{\text{load},1} = g_{mN} + g_{mbsN} + g_{dsN}$.
- **Circuit 2:** p-channel input M2; diode-connected p-channel load M1 with gate and drain at ground (ac ground) and source at $v_{\text{out}}$. Since $v_{sg1} = v_{sb1} = v_{sd1} = v_{\text{out}}$, M1 loads the output with $G_{\text{load},2} = g_{mP} + g_{mbsP} + g_{dsP}$.
- **Circuit 3:** n-channel input M1; diode-connected p-channel load M2 with source and bulk at $V_{DD}$ and gate and drain tied to $v_{\text{out}}$. Since $v_{sg2} = v_{sd2} = -v_{\text{out}}$ and $v_{sb2} = 0$ (no body effect), M2 loads the output with $G_{\text{load},3} = g_{mP} + g_{dsP}$.
- **Circuit 4:** p-channel input M2; diode-connected n-channel load M1 with source and bulk at ground and gate and drain tied to $v_{\text{out}}$. Since $v_{gs1} = v_{ds1} = v_{\text{out}}$ and $v_{bs1} = 0$ (no body effect), M1 loads the output with $G_{\text{load},4} = g_{mN} + g_{dsN}$.
- **Circuit 5:** n-channel input M1; p-channel current-source load M2 with source and bulk at $V_{DD}$, gate fixed at the dc bias $V_{BP}$ (ac ground), and drain at $v_{\text{out}}$. Since $v_{sg2} = v_{sb2} = 0$ and $v_{sd2} = -v_{\text{out}}$, M2 contributes only $G_{\text{load},5} = g_{dsP}$.
- **Circuit 6:** p-channel input M2; n-channel current-source load M1 with source and bulk at ground, gate fixed at the dc bias $V_{BN}$ (ac ground), and drain at $v_{\text{out}}$. Since $v_{gs1} = v_{bs1} = 0$ and $v_{ds1} = v_{\text{out}}$, M1 contributes only $G_{\text{load},6} = g_{dsN}$.

### Step 3 — Small-signal voltage gain of each circuit

Combining $G_{\text{out}} = G_{\text{load}} + g_{ds,\text{in}}$ with $g_{ds1} + g_{ds2} \approx 2\lambda I$ and writing $\eta = g_{mbs}/g_m$:

| Circuit | Input | Load | $\lvert A_v\rvert = g_{m,\text{in}}/G_{\text{out}}$ | Approximate $\lvert A_v\rvert$ ($g_m \gg \lambda I$) |
|---|---|---|---|---|
| 1 | n (M1) | n diode (source at $v_{\text{out}}$) | $g_{mN}/(g_{mN}+g_{mbsN}+2\lambda I)$ | $\approx 1/(1+\eta_N) < 1$ |
| 2 | p (M2) | p diode (source at $v_{\text{out}}$) | $g_{mP}/(g_{mP}+g_{mbsP}+2\lambda I)$ | $\approx 1/(1+\eta_P) < 1$ |
| 3 | n (M1) | p diode (drain at $v_{\text{out}}$) | $g_{mN}/(g_{mP}+2\lambda I)$ | $\approx \sqrt{2} \approx 1.41$ |
| 4 | p (M2) | n diode (drain at $v_{\text{out}}$) | $g_{mP}/(g_{mN}+2\lambda I)$ | $\approx 1/\sqrt{2} \approx 0.71$ |
| 5 | n (M1) | p current source | $g_{mN}/(2\lambda I)$ | $\gg 1$ |
| 6 | p (M2) | n current source | $g_{mP}/(2\lambda I)$ | $\gg 1$ |

Because every stage is inverting, the signed small-signal voltage gain is $A_v = -|A_v|$ for all six circuits.

### Step 4 — Largest small-signal gain

Only circuits 5 and 6 use current-source loads, giving $G_{\text{out}} = g_{ds1} + g_{ds2} \approx 2\lambda I$, typically one to two orders of magnitude smaller than the $g_m$-scale output conductance of circuits 1–4. Consequently, $|A_{v5}|$ and $|A_{v6}|$ are far larger than the gains of circuits 1–4, all of which are of order 1.

Between circuits 5 and 6, both have the same output conductance $G_{\text{out}} = g_{dsN} + g_{dsP} \approx 2\lambda I$, so their gain ratio is set solely by the input transconductance:

$$
\frac{|A_{v5}|}{|A_{v6}|} = \frac{g_{mN}}{g_{mP}} = \sqrt{\frac{K'_N}{K'_P}} = \sqrt{2}.
$$

Therefore, **circuit 5** (n-channel input M1 with p-channel current-source load M2) has the largest ac small-signal voltage gain.
