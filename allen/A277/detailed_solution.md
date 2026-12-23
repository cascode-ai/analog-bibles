# Detailed solution - A277

Every dc current in the two-stage op amp is a fixed multiple of $I_B$: for a matched input pair M1–M2 and mirror load M3–M4, $I_1 = I_2 = I_3 = I_4 = I_5/2 = k_1I_B/2$, while $I_6 = I_7 = k_2I_B$ (and any bias-reference branch generating $V_{\text{BIAS}}$ scales likewise). Because all $W/L$ ratios, $C_c$, $C_L$, and supply voltages are fixed, each performance metric follows a power law in $I_B$, appearing as a straight line on log–log axes. Normalizing to $I_B = 10\ \mu\mathrm{A}$ forces every line through $(10\ \mu\mathrm{A},\,1)$, so only the scaling exponent of each quantity is needed.

### Step 1 — How the small-signal parameters scale

In the standard first-order strong-inversion saturation model (fixed $W/L$, constant channel-length modulation parameter $\lambda$, neglecting the weak $(1 + \lambda V_{DS})$ factor in $g_m$ and $g_{ds}$),

$$
g_m = \sqrt{2K'(W/L)I_D} \propto I_B^{1/2}, \qquad g_{ds} = \lambda I_D \propto I_B .
$$

Both $g_{m1}$ (biased at $k_1I_B/2$) and $g_{m6}$ (biased at $k_2I_B$) obey the square-root law, while every output conductance ($g_{ds2}, g_{ds4}, g_{ds6}, g_{ds7}$) scales linearly with $I_B$.

### Step 2 — Exponent of each performance quantity

Substituting these scaling laws into the standard Miller-compensated two-stage op-amp expressions (with first-stage output resistance $R_I = 1/(g_{ds2}+g_{ds4})$ and open-loop output resistance $R_{out} = 1/(g_{ds6}+g_{ds7})$):

$$
\begin{aligned}
A_v(0) &= g_{m1}R_I \cdot g_{m6}R_{out} = \frac{g_{m1}g_{m6}}{(g_{ds2}+g_{ds4})(g_{ds6}+g_{ds7})} \propto \frac{I_B^{1/2}I_B^{1/2}}{I_B \cdot I_B} = I_B^{-1}, \\
\mathrm{GB} &= \frac{g_{m1}}{C_c} \propto I_B^{1/2}, \qquad z = \frac{g_{m6}}{C_c} \propto I_B^{1/2}, \\
P_{diss} &= (V_{DD}-V_{SS})(k_1 + k_2 + k_{\mathrm{bias}})I_B \propto I_B, \qquad \mathrm{SR} = \frac{I_5}{C_c} = \frac{k_1I_B}{C_c} \propto I_B, \\
R_{out} &= \frac{1}{g_{ds6}+g_{ds7}} \propto I_B^{-1}, \\
|p_1| &\approx \frac{1}{R_I\,g_{m6}R_{out}\,C_c} = \frac{(g_{ds2}+g_{ds4})(g_{ds6}+g_{ds7})}{g_{m6}C_c} = \frac{\mathrm{GB}}{A_v(0)} \propto \frac{I_B^{1/2}}{I_B^{-1}} = I_B^{3/2}.
\end{aligned}
$$

A few modeling checks confirm these exponents remain intact under standard variations:
- In $P_{diss}$, the constant factor $(k_1 + k_2 + k_{\mathrm{bias}})$ cancels upon normalization (with $k_{\mathrm{bias}} = 0$ if only the M5 and M6/M7 branches shown in [Fig. 1] are counted).
- Even if output-stage current $I_7 = k_2I_B$ limits slewing ($\mathrm{SR} = I_7/(C_c + C_L)$ or $(I_7 - I_5)/C_L$), $\mathrm{SR}$ still scales strictly $\propto I_B$.
- The dominant-pole expression uses the Miller approximation $g_{m6}R_{out} \gg 1$ and pole separation $|p_1| \ll |p_2|, z$. Since $g_{m6}/g_{m1}$ is independent of $I_B$, both $|p_2|/\mathrm{GB}$ and $z/\mathrm{GB}$ stay roughly constant, while $|p_1|$ rises fastest ($I_B^{3/2}$) because $\mathrm{GB}$ rises as $A_v(0)$ drops.

### Step 3 — Normalized values and slopes

Let $x = I_B/(10\ \mu\mathrm{A})$. Each normalized quantity is $x^n$, which plots as a straight line of slope $n$ decades per decade through $1$ at $x = 1$ ($10\ \mu\mathrm{A}$):

| Quantity | Normalized law | Slope (decades/decade) | at 100 µA ($x = 10$) | at 1000 µA ($x = 100$) |
|---|---|---|---|---|
| $A_v(0)$ | $x^{-1}$ | −1 | 0.1 | 0.01 |
| $\mathrm{GB}$ | $x^{1/2}$ | +1/2 | 3.16 | 10 |
| $P_{diss}$ | $x$ | +1 | 10 | 100 |
| $\mathrm{SR}$ | $x$ | +1 | 10 | 100 |
| $R_{out}$ | $x^{-1}$ | −1 | 0.1 | 0.01 |
| $\lvert p_1\rvert$ | $x^{3/2}$ | +3/2 | 31.6 | 1000 |
| $z$ | $x^{1/2}$ | +1/2 | 3.16 | 10 |

### Step 4 — Log–log plot

Quantities sharing an exponent coincide on the same line: $A_v(0)$ with $R_{out}$ (slope $-1$), $\mathrm{GB}$ with $z$ (slope $+1/2$), and $P_{diss}$ with $\mathrm{SR}$ (slope $+1$). Over $10\text{–}1000\ \mu\mathrm{A}$, the $|p_1|$ line spans $1$ to $10^3$, reaching the top of the requested $10^{-3}\text{–}10^{+3}$ vertical range, while $A_v(0)$ and $R_{out}$ end at $10^{-2}$.

![Log–log plot of seven normalized two-stage op-amp quantities versus bias current IB from 10 to 1000 µA, showing four straight lines of slopes −1, +1/2, +1, and +3/2 through (10 µA, 1)](/q/A277/solution-curves.svg)

These straight-line laws hold only while all transistors remain in strong-inversion saturation with $g_{m6}R_{out} \gg 1$: at very low currents devices enter weak inversion (where $g_m \propto I_D$, changing the exponents), and at very high currents growing overdrive voltages $V_{OV} \propto \sqrt{I_B}$ or velocity saturation eventually degrade the square-law model and headroom.
