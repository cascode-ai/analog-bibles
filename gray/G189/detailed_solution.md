# Detailed solution - G189

Use the symmetry of the differential pair, assuming both NMOS transistors are biased in saturation. For differential signals the common-source node is an ac ground, so the tail impedance drops out; for common-mode signals each half carries half of the tail current, so each half-circuit sees twice the tail impedance in its source. Each half-circuit is a common-source stage with $R_S$ at the gate and $R_L$ at the drain, and with $\lambda = 0$ ($r_o = \infty$), $\gamma = 0$ ($g_{mb} = 0$), and $C_{sb} = C_{db} = 0$.

### Step 1 — Device parameters

Each transistor carries $I_D = I_{SS}/2 = 0.5$ mA in saturation. With $W/L_{\text{eff}} = 100/1.6 = 62.5$,

$$
g_m = \sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = 1.936\ \mathrm{mA/V} \approx 1.94\ \mathrm{mA/V},
$$
$$
C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.67\ \mathrm{fF} \approx 74.7\ \mathrm{fF},\qquad C_{gd} = 14\ \mathrm{fF}.
$$

Unrounded intermediate values ($g_m = 1.936\ \mathrm{mA/V}$ and $C_{gs} = 74.67\ \mathrm{fF}$) are carried into the following calculations.

### Step 2 — Differential-mode gain

The DM half-circuit is a grounded-source stage driven by $v_{id}/2$ through $R_S$, giving $v_{o1} = -g_mR_L(v_{id}/2)$ at low frequency and $v_{od} = v_{o1} - v_{o2} = -g_mR_Lv_{id}$:

$$
A_{dm}(0) = -g_mR_L = -(1.936\ \mathrm{mA/V})(3\ \mathrm{k\Omega}) = -5.81\quad(15.3\ \mathrm{dB}).
$$

Under the Miller approximation at the gate, the input capacitance is $C_{M,\text{in}} = C_{gs} + C_{gd}(1 + g_mR_L) = 74.67\ \mathrm{fF} + (14\ \mathrm{fF})(6.81) = 170.0\ \mathrm{fF}$, yielding a single dominant pole

$$
\omega_{p,dm} = \frac{1}{R_S[C_{gs} + C_{gd}(1 + g_mR_L)]} = \frac{1}{(5\ \mathrm{k\Omega})(170.0\ \mathrm{fF})} = 1.18\times10^9\ \mathrm{rad/s}\;(f_{p,dm} \approx 187\ \mathrm{MHz}),
$$
$$
A_{dm}(s) \approx \frac{-g_mR_L}{1 + s/\omega_{p,dm}}.
$$

(The exact two-pole, one-zero DM half-circuit has poles at $182$ MHz and $8.87$ GHz and an RHP zero at $g_m/(2\pi C_{gd}) = 22.0$ GHz, placing the exact $-3$ dB frequency at $182$ MHz.) Because $f_{p,dm}$ lies far above $20$ MHz, $|A_{dm}|$ stays flat at $15.3$ dB over $10$ kHz–$20$ MHz (it is down only $0.05$ dB, to $15.2$ dB, at $20$ MHz).

### Step 3 — Common-mode gain

The tail impedance is $Z_T = R_T \parallel (1/sC_T) = R_T/(1 + sR_TC_T)$. Splitting the tail network symmetrically into two parallel halves gives each CM half-circuit a source impedance of $2Z_T = 2R_T \parallel \bigl(1/(sC_T/2)\bigr) = 2R_T/(1 + sR_TC_T)$, with the same time constant $(2R_T)(C_T/2) = R_TC_T$. Neglecting the high-frequency transistor capacitances $C_{gs}$ and $C_{gd}$ first, a degenerated common-source stage has gain $-g_mR_L/(1 + g_m\cdot2Z_T)$, so

$$
A_{cm}(s) \approx -\frac{g_mR_L}{1 + 2g_mZ_T} = -\frac{g_mR_L}{1 + \dfrac{2g_mR_T}{1 + sR_TC_T}} = -\frac{g_mR_L(1 + sR_TC_T)}{1 + 2g_mR_T + sR_TC_T} \approx -\frac{R_L}{2Z_T} = -\frac{R_L}{2R_T}(1 + sR_TC_T).
$$

The final step uses $2g_m|Z_T| \gg 1$, which holds across the entire $10$ kHz–$20$ MHz band: $2g_mR_T = 1162$ at dc and $2g_m|Z_T| = 15.4 \gg 1$ even at $20$ MHz (the neglected pole lies at $(1 + 2g_mR_T)/(2\pi R_TC_T) \approx 308$ MHz without $C_{gs}, C_{gd}$, or as a complex pair at $|f_p| \approx 237$ MHz in the full model; $C_{gd}$ feedthrough shifts the zero negligibly from $265$ kHz to $269$ kHz).

- Low frequency: $|A_{cm}(0)| \approx R_L/(2R_T) = 3\ \mathrm{k\Omega}/600\ \mathrm{k\Omega} = 0.0050$ ($-46.0$ dB).
- Zero: $f_z = 1/(2\pi R_TC_T) = 1/[2\pi(300\ \mathrm{k\Omega})(2\ \mathrm{pF})] = 265$ kHz. Above $f_z$, $C_T$ shunts $R_T$ and $|A_{cm}|$ rises at $+20$ dB/decade.

### Step 4 — Common-mode rejection ratio

Taking the ratio over $10$ kHz–$20$ MHz (where $A_{dm} \approx -g_mR_L$),

$$
\mathrm{CMRR}(j\omega) = \left|\frac{A_{dm}}{A_{cm}}\right| \approx \left|1 + \frac{2g_mR_T}{1 + j\omega R_TC_T}\right| \approx \frac{2g_mR_T}{|1 + j\omega R_TC_T|},
$$

which equals $2(1.936\ \mathrm{mA/V})(300\ \mathrm{k\Omega}) = 1162$ ($61.3$ dB; exact $1 + 2g_mR_T = 1163$) at low frequency and falls at $-20$ dB/decade above $265$ kHz.

| $f$ | 10 kHz | 265 kHz | 1 MHz | 10 MHz | 20 MHz |
|---|---|---|---|---|---|
| $\lvert A_{dm}\rvert$ (dB) | 15.3 | 15.3 | 15.3 | 15.3 | 15.2 |
| $\lvert A_{cm}\rvert$ (dB) | −46.0 | −43.1 | −34.3 | −14.6 | −8.6 |
| CMRR (dB) | 61.3 | 58.4 | 49.6 | 29.9 | 23.8 |

These values come from the full half-circuit models (including $C_{gs}$ and $C_{gd}$); the approximate expressions above reproduce them to within $0.15$ dB across the entire $10$ kHz–$20$ MHz band.

![Magnitudes in dB versus log frequency: flat 15.3-dB differential gain, common-mode gain rising from −46.0 dB above the 265-kHz zero, and CMRR falling from 61.3 dB](/q/G189/solution-curves.svg)

### Step 5 — Behaviour over the band

Over $10$ kHz–$20$ MHz the differential gain is flat because its dominant pole lies near $182$–$187$ MHz, well above the band. The common-mode gain is set by the tail impedance: it stays flat at $-46.0$ dB while $R_T$ dominates and rises at $+20$ dB/decade once $C_T$ takes over above $265$ kHz, reaching about $-8.6$ dB at $20$ MHz. The CMRR, their ratio, therefore falls from $61.3$ dB at $-20$ dB/decade above $265$ kHz to about $23.8$ dB at $20$ MHz. The tail capacitance $C_T$, rather than $R_T$, limits the high-frequency CMRR.
