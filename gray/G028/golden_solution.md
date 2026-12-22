# Golden Solution - G028

## Reference answer

For $V_{GS}\le V_{t0}=0.7\ \mathrm V$ (subthreshold conduction ignored), $\sqrt{I_D}=0$. Above $V_t=0.7\ \mathrm V$, the $1\ \mu\mathrm m$ curve starts with the same initial slope as the long-channel line of Fig. 1.44*a* ($5.20\ \sqrt{\mu\mathrm A}/\mathrm V$) and bends downward (concave), reaching $\sqrt{I_D}\approx 11.4\ \sqrt{\mu\mathrm A}$ ($I_D\approx 129\ \mu\mathrm A$) at $V_{GS}=5\ \mathrm V$ versus $\approx 22.3\ \sqrt{\mu\mathrm A}$ ($I_D\approx 499\ \mu\mathrm A$) on the square-law line.

### Equations and operating region

With $V_{SB}=0$, $V_t=0.7\ \mathrm V$, $\lambda=0$, $K=\tfrac{k'}{2}(W/L)=27\ \mu\mathrm{A/V^2}$ ($\sqrt{K}=5.20\ \sqrt{\mu\mathrm A}/\mathrm V$), and $V_c=\mathcal E_c L=1.50\ \mathrm V$. Under the chapter piecewise velocity–field model ($v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$ for $\mathcal E\le\mathcal E_c$, capped at $v_{scl}=\mu_n\mathcal E_c/2$ for $\mathcal E\ge\mathcal E_c$), the drain reaches $\mathcal E_c$ at $V_{DS(act)}=V_c V_{ov}/(V_c+V_{ov})\le 1.11\ \mathrm V<V_{DS}=5\ \mathrm V$, so the device stays in the active region for $0.7\ \mathrm V<V_{GS}\le 5\ \mathrm V$:

$$
\sqrt{I_D}=\frac{5.20\,V_{ov}}{\sqrt{1+V_{ov}/V_c}}\ \sqrt{\mu\mathrm A}\quad\text{(velocity saturation)},\qquad
\sqrt{I_D}=5.20\,V_{ov}\ \sqrt{\mu\mathrm A}\quad\text{(square law)}.
$$

### Key values

| $V_{GS}$ (V) | 1.0 | 1.5 | 2.0 | 3.0 | 4.0 | 5.0 |
|---|---|---|---|---|---|---|
| Short-channel $\sqrt{I_D}$ ($\sqrt{\mu\mathrm A}$) | 1.42 | 3.36 | 4.94 | 7.51 | 9.59 | 11.4 |
| Square-law $\sqrt{I_D}$ ($\sqrt{\mu\mathrm A}$) | 1.56 | 4.16 | 6.76 | 11.95 | 17.1 | 22.3 |

### Comparison with Fig. 1.44*a*

- Local slope: $d\sqrt{I_D}/dV_{GS}=5.20\,\bigl(1+V_{ov}/(2V_c)\bigr)/\bigl(1+V_{ov}/V_c\bigr)^{3/2}$ falls from $5.20\ \sqrt{\mu\mathrm A}/\mathrm V$ at threshold to $3.22$ at $V_{ov}=1\ \mathrm V$ and $1.66\ \sqrt{\mu\mathrm A}/\mathrm V$ at $V_{ov}=4.3\ \mathrm V$.
- Main difference at large $V_{GS}$: Fig. 1.44*a* has $W=L=20\ \mu\mathrm m$ (same $W/L=1$, $V_{DS}=5\ \mathrm V$, $V_t=0.7\ \mathrm V$), giving $\mathcal E_c L=30\ \mathrm V\gg V_{ov}$ so velocity saturation is negligible. At $L=1\ \mu\mathrm m$, $\mathcal E_c L=1.50\ \mathrm V$ is comparable to $V_{ov}$; velocity saturation pushes $I_D$ toward linear in $V_{ov}$ ($\sqrt{I_D}\propto\sqrt{V_{ov}}$), bending the curve downward.
- Fitting a straight line to the short-channel curve would underestimate $k'$ and shift the extrapolated threshold voltage.

![Comparison of sqrt(ID) versus VGS for the W = L = 1 um NMOS with velocity saturation (solid) and the square-law line of Fig. 1.44(a) (dashed)](/q/G028/solution-curves.svg)

## Grading notes

- +2: Curve is zero for $V_{GS}\le 0.7\ \mathrm V$, starts at $V_t=0.7\ \mathrm V$ with the long-channel slope and bends downward, reaches $\sqrt{I_D}(5\ \mathrm V)\approx 10.8$–$11.9\ \sqrt{\mu\mathrm A}$ (or $I_D\approx 116$–$142\ \mu\mathrm A$), and attributes the large-$V_{GS}$ difference to velocity saturation (current below square law, tending toward linear in $V_{ov}$).
- +1: Correct shape and explanation with values only roughly right ($\pm 15\%$), including using the smooth-curve derivative-zero variant $I_D=K V_{DS(act)}^2$ with $V_{DS(act)}=V_c(\sqrt{1+2V_{ov}/V_c}-1)$ ($\sqrt{I_D}\approx 12.4\ \sqrt{\mu\mathrm A}$ at $5\ \mathrm V$).
- 0: Correct values without a valid explanation, or correct explanation without plot features.
- -2 (asserted as fact): Short-channel curve above the long-channel line, a straight line claimed for the $1\ \mu\mathrm m$ device, or the difference attributed to subthreshold conduction (excluded by the problem) or to a $W/L$ difference (both devices have $W/L=1$).
