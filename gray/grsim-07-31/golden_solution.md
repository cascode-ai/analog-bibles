# Golden Solution - grsim-07-31

## Reference answer

**Bias and small-signal elements:** By symmetry with the 1-mA tail, $I_{E2} = I_{E3} = 0.5\ \mathrm{mA}$, giving $I_{C2} = \frac{\beta}{\beta+1}I_{E2} = 0.4975\ \mathrm{mA}$ and $I_{B2} = I_{E2}/(\beta+1) = 2.49\ \mu\mathrm{A}$. Applying KCL at the emitter of $Q_1$ (and $Q_4$) adds $I_{B2}$ to the $10\text{-}\mu\mathrm{A}$ bias source:
$$I_{E1} = 10\ \mu\mathrm{A} + 2.49\ \mu\mathrm{A} = 12.49\ \mu\mathrm{A}, \qquad I_{C1} = \frac{\beta}{\beta+1}I_{E1} = 12.43\ \mu\mathrm{A}.$$
All four transistors are forward-active ($V_{B1} \approx 0\ \mathrm{V}$, $V_{E1} = V_{B2} \approx -0.7\ \mathrm{V}$, $V_{C2} = 3.51\ \mathrm{V}$, $V_{CB1} = 6.00\ \mathrm{V}$, $V_{CB2} = 4.21\ \mathrm{V}$, $V_{CS2} = 9.51\ \mathrm{V}$). Thus:
- $Q_1, Q_4$: $g_{m1} = 0.478\ \mathrm{mA/V}$, $r_{\pi1} = 418.5\ \mathrm{k\Omega}$;
- $Q_2, Q_3$: $g_{m2} = 19.14\ \mathrm{mA/V}$, $r_{\pi2} = 10.45\ \mathrm{k\Omega}$;
- From $f_T = 500\ \mathrm{MHz}$ at $2\ \mathrm{mA}$ ($g_m = 76.92\ \mathrm{mA/V}$, $g_m/\omega_T = 24.49\ \mathrm{pF}$): $\tau_F = (24.49 - 0.5 - 4)\ \mathrm{pF} / (76.92\ \mathrm{mA/V}) = 259.8\ \mathrm{ps} \approx 260\ \mathrm{ps}$;
- $C_{\pi1} = 4.12\ \mathrm{pF}$, $C_{\pi2} = 8.97\ \mathrm{pF}$, $C_{\mu1} = 0.145\ \mathrm{pF}$, $C_{\mu2} = 0.170\ \mathrm{pF}$, $C_{cs2} = 0.468\ \mathrm{pF}$ ($C_{cs1}$ lies between $+6\ \mathrm{V}$ and $-6\ \mathrm{V}$ ac grounds).
*(With the $\alpha \approx 1$ shortcut $I_{C2} = 0.5\ \mathrm{mA}$, $I_{B2} = 2.5\ \mu\mathrm{A}$, $I_{C1} = 12.5\ \mu\mathrm{A}$, all results change by $\le 0.5\%$.)*

**(a)** Low-frequency differential output for single-ended input $v_i$ ($v_o = v_{c2} - v_{c3}$):
$$\frac{v_o}{v_i} = -g_{m2}R_C \cdot \frac{(\beta + 1)r_{\pi2}}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} = -95.68 \times 0.8306 = -79.5\ (38.00\ \mathrm{dB})$$
*(or $-79.9$ under $\alpha \approx 1$).*

**(b)** DM half-circuit zero-value time constants ($r_b = 0$):
- $C_{\pi1}$: $R_{\pi10} = r_{\pi1} \parallel \dfrac{R_S + r_{\pi2}}{1 + g_{m1}r_{\pi2}} = 3.38\ \mathrm{k\Omega} \to 14.0\ \mathrm{ns}$;
- $C_{\mu1}$: $R_{\mu10} = R_S \parallel [r_{\pi1} + (\beta + 1)r_{\pi2}] = 9.96\ \mathrm{k\Omega} \to 1.44\ \mathrm{ns}$;
- $C_{\pi2}$: $R_{\pi20} = r_{\pi2} \parallel \dfrac{R_S + r_{\pi1}}{\beta + 1} = 10.45\ \mathrm{k\Omega} \parallel 2.13\ \mathrm{k\Omega} = 1.77\ \mathrm{k\Omega} \to 15.9\ \mathrm{ns}$;
- $C_{\mu2}$: $R_{\mu20} = R_{\pi20} + R_C + g_{m2}R_C R_{\pi20} = 176.2\ \mathrm{k\Omega} \to 29.9\ \mathrm{ns}$;
- $C_{cs2}$: $R_{cs20} = R_C = 5.00\ \mathrm{k\Omega} \to 2.34\ \mathrm{ns}$.

Total time constant $T_0 = 63.6\ \mathrm{ns} \implies f_{-3\text{dB}} \approx \dfrac{1}{2\pi T_0} = 2.50\ \mathrm{MHz}$.

**(c)** SPICE simulation of the full BJT circuit ($r_b = 0$, $V_T = 26\ \mathrm{mV}$, bias-point $C_{je} = 4\ \mathrm{pF}$):
- Low-frequency gain: $-79.5$ ($38.00\ \mathrm{dB}$);
- $-3\text{-dB}$ bandwidth: $3.66\ \mathrm{MHz}$ ($3.67\ \mathrm{MHz}$ with the fixed-$V_{BE}=0.7\ \mathrm{V}$ linear model; $3.48\text{–}3.72\ \mathrm{MHz}$ across standard SPICE $C_{je}$/temperature conventions). The ZVTC estimate ($2.50\ \mathrm{MHz}$) is $\approx 1.46\times$ conservative because the inductive output impedance of the emitter follower interacts with the Miller input capacitance of $Q_2$ to create a nearly maximally flat complex pole pair at $-2.59 \pm j2.54\ \mathrm{MHz}$ ($f_n \approx 3.63\ \mathrm{MHz}$, $\zeta \approx 0.714$), assisted by the $C_{\pi1}$ LHP feedforward zero at $-18.5\ \mathrm{MHz}$;
- At $100\ \mathrm{MHz}$: $|v_o/v_i| = 0.467$ ($-6.61\ \mathrm{dB}$), absolute phase $+46.8^\circ$ (a phase lag of $133.2^\circ$ from the low-frequency $180^\circ$).

**(d)** With $r_b = 200\ \Omega$ in every transistor:
- Low-frequency gain: $-78.2$ ($37.87\ \mathrm{dB}$, down $1.6\%$ or $0.14\ \mathrm{dB}$);
- Hand ZVTC estimate: $T_0 = 67.1\ \mathrm{ns} \implies 2.37\ \mathrm{MHz}$ (down $5.3\%$);
- Simulated $-3\text{-dB}$ bandwidth: $3.45\ \mathrm{MHz}$ ($3.47\ \mathrm{MHz}$ linear model, down $5.6\%$);
- At $100\ \mathrm{MHz}$: $|v_o/v_i| = 0.448$ ($-6.97\ \mathrm{dB}$), absolute phase $+45.9^\circ$ (lag $134.1^\circ$).
- Effect: $r_b = 200\ \Omega$ has only a minor impact ($\approx 1.6\%$ on gain, $\approx 5.6\%$ on bandwidth) because it is much smaller than the $10\text{-k}\Omega$ source resistance at $Q_1$ and small compared with the $2.13\text{-k}\Omega$ follower output resistance and $10.45\text{-k}\Omega$ $r_{\pi2}$ at $Q_2$.

## Grading notes

- **+2**: Accounts for $I_{B2} \approx 2.5\ \mu\mathrm{A}$ in the $Q_1/Q_4$ bias ($I_{C1} \approx 12.4\text{–}12.5\ \mu\mathrm{A}$); obtains (a) $v_o/v_i \approx -79.5$ to $-80$ ($\pm 5\%$) and (b) ZVTC $f_{-3\text{dB}} \approx 2.50\ \mathrm{MHz}$ ($2.3\text{–}2.7\ \mathrm{MHz}$) with $C_{\mu2}$, $C_{\pi2}$, and $C_{\pi1}$ identified as the dominant terms; runs a consistent BJT/small-signal SPICE simulation giving (c) gain $\approx 38.0\ \mathrm{dB}$ ($\pm 0.5\ \mathrm{dB}$), $-3\text{-dB}$ bandwidth $3.4\text{–}3.8\ \mathrm{MHz}$ (explaining why ZVTC is conservative via complex poles and/or the $C_{\pi1}$ LHP zero), and at $100\ \mathrm{MHz}$ magnitude $-6.0$ to $-7.5\ \mathrm{dB}$ with phase lag $128^\circ\text{–}140^\circ$; and in (d) finds a small drop with $r_b = 200\ \Omega$ ($\approx 1.5\text{–}2\%$ in gain, $\approx 5\text{–}6\%$ in bandwidth) with sound impedance reasoning.
- **+1**: Correct methodology across hand and SPICE parts, but with one bounded slip—for example, neglecting $I_{B2}$ in hand bias ($I_{C1} = 10\ \mu\mathrm{A}$, yielding $-76.7$ and ZVTC $2.1\ \mathrm{MHz}$) while keeping a consistent model, omitting the physical explanation for why simulated bandwidth exceeds ZVTC, or minor discrepancy in SPICE $C_{je}$/temperature modeling without comment.
- **0**: Roughly half correct—such as accurate hand parts (a)–(b) with missing/inconsistent SPICE results in (c)–(d), or a valid SPICE simulation and $r_b$ trend accompanied by major ZVTC resistance errors (e.g., missing Miller multiplication on $C_{\mu2}$ or wrong follower output resistance).
- **−1**: Only basic setup or isolated formulas correct, with substantial errors across both hand and simulation parts (e.g., wrong gain sign combined with major time-constant errors, or multiple sub-parts missing/incorrect).
- **−2**: Fundamental conceptual errors asserted as fact—such as treating emitter followers as having voltage gain $\beta$, equating the zero-value estimate with the exact $-3\text{-dB}$ frequency while the simulation shows $\approx 1.5\times$ higher bandwidth without comment, or claiming $r_b = 200\ \Omega$ reduces bandwidth by a large factor.
