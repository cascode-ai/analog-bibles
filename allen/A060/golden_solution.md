# Golden Solution - A060

## Reference answer

$\dfrac{v_{out}(s)}{v_{in}(s)} = \dfrac{1}{1 + s R_{on1} C_{tot}} = \dfrac{1}{1 + s/\omega_p}$: a single-pole low-pass response with unity dc gain, no finite zero, and

$$\frac{v_{out}(s)}{v_{in}(s)} = \frac{1}{1 + s/(1.17\times10^{10}\ \mathrm{rad/s})}, \qquad \omega_p = \frac{1}{R_{on1}C_{tot}} = 1.17\times10^{10}\ \mathrm{rad/s}\ (f_p = 1.86\ \mathrm{GHz}),$$

using the complete Level-1 small-signal model (excluding M1's unspecified source/drain junction capacitances), with $R_{on1} = 1.84\ \mathrm{k\Omega}$ and $C_{tot} = 46.5\ \mathrm{fF}$ ($\tau = R_{on1}C_{tot} = 85.5\ \mathrm{ps}$).

- **DC operating point**: M2's gate draws zero dc current, so $I_{D1} = 0$, $V_{DS1} = 0$, and $V_{OUT} = V_{IN} = 2\ \mathrm{V}$. M1 ($V_{G1} = 5\ \mathrm{V}$, $V_{GS1} = 3\ \mathrm{V}$, $V_{SB1} = 2\ \mathrm{V}$) is on in nonsaturation at the $V_{DS1} = 0$ edge; M2 ($V_{GS2} = 2\ \mathrm{V} > V_{T0}$, $V_{DS2} = 0$, $V_{SB2} = 0$) is strongly inverted in nonsaturation with source, drain, and bulk grounded.
- **M1 small-signal resistance**: Including the body effect, $V_{T1} = 0.7 + 0.4(\sqrt{2.7} - \sqrt{0.7}) = 1.023\ \mathrm{V}$ ($V_{GS1} - V_{T1} = 1.977\ \mathrm{V}$). At $V_{DS1} = 0$, $g_{m1} = 0$ and $g_{mbs1} = 0$, leaving a pure conductance between $v_{in}$ and $v_{out}$:
  $$g_{ds1} = K'\frac{W_1}{L_1}(V_{GS1} - V_{T1}) = (110\ \mu\mathrm{A/V^2})(2.5)(1.9774\ \mathrm{V}) = 543.8\ \mu\mathrm{S} \implies R_{on1} = r_{ds1} = 1.839\ \mathrm{k\Omega} \approx 1.84\ \mathrm{k\Omega}.$$
- **Total small-signal capacitance at $v_{out}$**: In nonsaturation ($L_{eff} = L$), $C_{gs} = \tfrac{1}{2}C_{ox}WL + \mathrm{CGSO}\cdot W$, $C_{gd} = \tfrac{1}{2}C_{ox}WL + \mathrm{CGDO}\cdot W$, and $C_{gb} = \mathrm{CGBO}\cdot L$.
  - M2 (all three gate capacitances go to ground): $C_{g2} = C_{ox}W_2L_2 + (\mathrm{CGSO}+\mathrm{CGDO})W_2 + \mathrm{CGBO}\cdot L_2 = 39.52 + 1.76 + 2.80 = 44.08\ \mathrm{fF}$.
  - M1 (gate at $5\ \mathrm{V}$ dc = ac ground): $C_{gd1} = \tfrac{1}{2}C_{ox}W_1L_1 + \mathrm{CGDO}\cdot W_1 = 1.976 + 0.44 = 2.416\ \mathrm{fF}$ appears directly in parallel from $v_{out}$ to ac ground ($C_{gs1}$ is across the ideal source $v_{in}$; $C_{gb1}$ is shorted between ac ground and ground; $C_{bs1}, C_{bd1}$ are neglected as instructed).
  - Total node capacitance: $C_{tot} = C_{g2} + C_{gd1} = 44.08 + 2.416 = 46.50\ \mathrm{fF}$.
- **Results under common hand-analysis approximations** (computed from unrounded $R_{on1} = 1.839\ \mathrm{k\Omega}$):

| Capacitance model at $v_{out}$ | $C$ (fF) | $\omega_p$ (rad/s) | $f_p$ (GHz) |
|---|---:|---:|---:|
| Complete Level-1 model ($C_{g2} + C_{gd1}$) | $46.50$ | $1.17\times10^{10}$ | $1.86$ |
| M2 gate only ($C_{g2}$, neglecting $C_{gd1}$) | $44.08$ | $1.23\times10^{10}$ | $1.96$ |
| M2 oxide + S/D overlaps (neglecting $C_{gd1}$ and $\mathrm{CGBO}$) | $41.28$ | $1.32\times10^{10}$ | $2.10$ |
| M2 gate-oxide only ($C_{ox}W_2L_2$) | $39.52$ | $1.38\times10^{10}$ | $2.19$ |

## Grading notes

- **+2**: First-order low-pass transfer function $1/(1 + sR_{on1}C)$ with unity dc gain; M1 recognized as a nonsaturated ($V_{DS1} = 0$) resistor with the body effect included ($V_{T1} \approx 1.02\ \mathrm{V}$, $R_{on1} \approx 1.84\ \mathrm{k\Omega}$); and total capacitance at $v_{out}$ properly computed from M2's inverted gate capacitance with or without overlap terms and M1's $C_{gd1}$ ($C \approx 39.5\text{–}46.5\ \mathrm{fF}$, allowing minor rounding within $39\text{–}47\ \mathrm{fF}$), giving $\omega_p \approx 1.15\text{–}1.45\times10^{10}\ \mathrm{rad/s}$ ($1.8\text{–}2.3\ \mathrm{GHz}$). Describing $V_{DS1} = 0$ as the edge of the triode (linear) region is accurate and not a false claim, provided M1 is modeled with its linear-region conductance $g_{ds1}$.
- **+1**: Body effect on M1 neglected ($V_{T1} = 0.7\ \mathrm{V}$, $R_{on1} \approx 1.58\ \mathrm{k\Omega}$, giving $\omega_p \approx 1.36\text{–}1.60\times10^{10}\ \mathrm{rad/s}$ depending on which capacitance terms are kept) with everything else right; or one minor arithmetic/rounding slip that leaves $\omega_p$ inside the +2 range.
- **0**: Correct structure (first-order RC low-pass with unity dc gain), but a computational slip in $R_{on1}$ or $C$ moves $\omega_p$ outside the +2 range (for example, taking M1's oxide capacitance 10× too large, giving $C \approx 58\text{–}64\ \mathrm{fF}$ and $\omega_p \approx 0.9\times10^{10}\ \mathrm{rad/s}$, or an error of roughly a factor of 2 in $R_{on1}$ or $C$).
- **−1**: Correct low-pass concept, but multiple major parameter errors (e.g., both omitting the body effect and miscomputing $C$), or leaving the answer purely symbolic without evaluating $R_{on1}$ and $C$.
- **−2** (asserted as fact): M1 treated as a saturated amplifier or source follower, a high-pass response or a dc gain other than 1, M2's capacitance taken as overlap only (a few fF, omitting the inverted channel oxide capacitance $C_{ox}W_2L_2$), or $\omega_p$ off by an order of magnitude or more.
