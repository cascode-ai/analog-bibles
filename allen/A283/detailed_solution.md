# Detailed solution - A283

Find the bias currents, then the small-signal parameters, then the supply-to-output gains from the two-node small-signal model (first-stage output $V_1$ and op-amp output $V_{out}$). PSRR is evaluated with the textbook unity-gain-follower measurement: the op amp is connected as a unity-gain follower ($v_- = v_{out}$, $v_+ = 0$), so $\mathrm{PSRR} = v_{\mathrm{supply}}/v_{\mathrm{out}} = (1+A_v)/A_{\mathrm{supply}}$. As stated, the gate–source bias voltages of M5 and M7 are held fixed with respect to $V_{SS}$, and all devices operate in saturation; we use the standard first-order small-signal formulas $g_m=\sqrt{2K'(W/L)I_D}$ and $g_{ds}=\lambda I_D$.

### Step 1 — Bias currents

The diode-connected M9 (PMOS, $1/1$) and M8 (NMOS, $1/1$) share the $V_{DD}-V_{SS}=3\ \mathrm{V}$ supply and carry the same current $I_8$. Neglecting the $1+\lambda V_{DS}$ factor in the DC bias equation, $V_{SG9}+V_{GS8}=3\ \mathrm{V}$ gives

$$
0.7+\sqrt{\frac{2I_8}{50\ \mu\mathrm{A/V^2}}}+0.7+\sqrt{\frac{2I_8}{110\ \mu\mathrm{A/V^2}}}=3\ \mathrm{V}
\;\Rightarrow\;
\left(0.2000+0.1348\right)\sqrt{I_8/(\mu\mathrm{A})}=1.6\;\Rightarrow\;I_8=22.83\ \mu\mathrm{A}\approx 22.8\ \mu\mathrm{A}.
$$

(If $1+\lambda V_{DS}$ is retained for M8 and M9, $I_8 = 24.5\ \mu$A, shifting the DC PSRRs by $-6.6\%$ and the roots by $3\text{--}11\%$.)

M5 ($2/1$) and M7 ($10/1$) mirror M8 ($1/1$), and the balanced differential pair splits $I_5$ equally:

$$
I_5 = 2I_8 = 45.7\ \mu\mathrm{A},\qquad
I_1 = I_2 = I_3 = I_4 = \frac{I_5}{2} = I_8 = 22.8\ \mu\mathrm{A},\qquad
I_6 = I_7 = 10I_8 = 228\ \mu\mathrm{A}.
$$

### Step 2 — Small-signal parameters

Using the unrounded bias current $I_8 = 22.83\ \mu$A:

$$
\begin{aligned}
g_{mI} &= g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.83\ \mu\mathrm{A})} = 224\ \mu\mathrm{S},\\
g_{mII} &= g_{m6} = \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228.3\ \mu\mathrm{A})} = 1.51\ \mathrm{mS},\\
G_I &= g_{ds2}+g_{ds4} = (0.04+0.05)(22.83\ \mu\mathrm{A}) = 2.06\ \mu\mathrm{S},\\
g_{ds6} &= (0.05)(228.3\ \mu\mathrm{A}) = 11.4\ \mu\mathrm{S},\qquad
g_{ds7} = (0.04)(228.3\ \mu\mathrm{A}) = 9.13\ \mu\mathrm{S},\qquad
G_{II} = g_{ds6}+g_{ds7} = 20.6\ \mu\mathrm{S},
\end{aligned}
$$

with $C_{gd7}=C_{GDO}W_7=(220\ \mathrm{pF/m})(10\ \mu\mathrm{m})=2.2\ \mathrm{fF}$, $C_L = 20\ \mathrm{pF}$, and open-loop DC gain

$$
A_v(0) = \frac{g_{mI}g_{mII}}{G_IG_{II}} = 8.02\times 10^3\quad (78.1\ \mathrm{dB}).
$$

### Step 3 — Nodal equations, supply gains, and the follower PSRR

In the two-node small-signal model (neglecting first-stage node capacitance and tail conductance $g_{ds5}$), $V_{DD}$ ripple enters node $V_1$ with total conductance $G_I = g_{ds2}+g_{ds4}$—diode-connected M3 keeps the mirror node $V_{D1}$ tracking $V_{DD}$, so with $i_{d1}+i_{d2}=0$ the mirror and M2 couple $V_{DD}$ to $V_1$ through $g_{ds4}$ and $g_{ds2}$—and enters $V_{out}$ through M6's source ($g_{mII}+g_{ds6}$). With $V_{GS7}$ fixed relative to $V_{SS}$, $V_{SS}$ ripple enters $V_{out}$ through $g_{ds7}$ and $C_{gd7}$ (since M7's gate tracks $V_{SS}$). KCL at $V_1$ and $V_{out}$ gives

$$
\begin{aligned}
G_I(v_1 - v_{dd}) + sC_c(v_1 - v_{out}) + g_{mI}v_{in} &= 0,\\
g_{mII}(v_1 - v_{dd}) + g_{ds6}(v_{out} - v_{dd}) + (g_{ds7}+sC_{gd7})(v_{out} - v_{ss}) + sC_c(v_{out} - v_1) + sC_Lv_{out} &= 0.
\end{aligned}
$$

Because $C_{gd7} = 2.2\ \mathrm{fF} \ll C_L = 20\ \mathrm{pF}$, we replace $C_L + C_{gd7} \approx C_L$ in the common denominator $D(s) = G_IG_{II} + s[C_c(g_{mII}+G_I+G_{II}) + C_LG_I] + s^2C_cC_L$. Solving the linear system yields the differential and supply transfer functions:

$$
A_v=\frac{g_{mI}(g_{mII}-sC_c)}{D},\qquad
A_{dd}=\frac{G_Ig_{ds6}+sC_c(g_{mII}+g_{ds6}+G_I)}{D},\qquad
A_{ss}=\frac{(g_{ds7}+sC_{gd7})(G_I+sC_c)}{D}.
$$

In the unity-gain follower ($v_{in} = -v_{out}$), superposition gives $v_{out} = A_{\mathrm{supply}}v_{\mathrm{supply}} - A_vv_{out}$, so

$$
\mathrm{PSRR} = \frac{v_{\mathrm{supply}}}{v_{\mathrm{out}}} = \frac{1+A_v}{A_{\mathrm{supply}}} = \frac{D(s) + g_{mI}(g_{mII}-sC_c)}{A_{\mathrm{supply}}D(s)}.
$$

The numerator is the follower's closed-loop characteristic polynomial:

$$
N(s) = D(s) + g_{mI}(g_{mII}-sC_c) = (g_{mI}g_{mII}+G_IG_{II}) + s\bigl[C_c(g_{mII}-g_{mI}+G_I+G_{II}) + C_LG_I\bigr] + s^2C_cC_L.
$$

Following the standard textbook PSRR approximation, neglecting the RHP zero ($-sC_c$ in $A_v$) together with $G_I, G_{II} \ll g_{mII}$ reduces $N(s)$ to $g_{mI}g_{mII}\bigl(1 + s/GB + s^2/(GB\,|p_2|)\bigr)$, where $GB = g_{mI}/C_c$ and $|p_2| = g_{mII}/C_L$. Under the textbook wide-separation assumption $|p_2| \gg GB$, this factors into two real zeros at the follower's approximate closed-loop poles:

$$
N(s) \approx g_{mI}g_{mII}\left(1+\frac{sC_c}{g_{mI}}\right)\left(1+\frac{sC_L}{g_{mII}}\right).
$$

(Since $|p_2|/GB \approx 1.69$ is moderate here, the exact roots of $N(s)$ are actually a complex-conjugate pair, computed in Step 6.)

### Step 4 — $\mathrm{PSRR}^+$

Dividing the factored numerator by $A_{dd}D = G_Ig_{ds6} + sC_c(g_{mII}+g_{ds6}+G_I)$ and neglecting $g_{ds6}+G_I = 13.5\ \mu\mathrm{S} \ll g_{mII} = 1.51\ \mathrm{mS}$ (a $0.9\%$ effect):

$$
\mathrm{PSRR}^+ \approx \frac{g_{mI}g_{mII}}{G_Ig_{ds6}}\cdot\frac{(1+sC_c/g_{mI})(1+sC_L/g_{mII})}{1+s\,g_{mII}C_c/(G_Ig_{ds6})}.
$$

| Item | Expression | Value |
|---|---|---|
| $\mathrm{PSRR}^+(0)$ | $g_{mI}g_{mII}/(G_Ig_{ds6})$ | $1.44\times10^4$ ($83.2$ dB) |
| Zero | $-g_{mI}/C_c$ | $-4.48\times10^7$ rad/s ($-7.13$ MHz) |
| Zero | $-g_{mII}/C_L$ | $-7.56\times10^7$ rad/s ($-12.0$ MHz) |
| Pole | $-G_Ig_{ds6}/(g_{mII}C_c)$ | $-3.11\times10^3$ rad/s ($-494$ Hz) |

(Retaining $g_{ds6}+G_I$ in the denominator shifts the pole slightly to $-3.08\times10^3$ rad/s, $-490$ Hz.)

### Step 5 — $\mathrm{PSRR}^-$

Dividing the factored numerator by $A_{ss}D = (g_{ds7}+sC_{gd7})(G_I+sC_c)$:

$$
\mathrm{PSRR}^- \approx \frac{g_{mI}g_{mII}}{G_Ig_{ds7}}\cdot\frac{(1+sC_c/g_{mI})(1+sC_L/g_{mII})}{(1+sC_c/G_I)(1+sC_{gd7}/g_{ds7})}.
$$

| Item | Expression | Value |
|---|---|---|
| $\mathrm{PSRR}^-(0)$ | $g_{mI}g_{mII}/(G_Ig_{ds7})$ | $1.80\times10^4$ ($85.1$ dB) |
| Zeros | $-g_{mI}/C_c$, $-g_{mII}/C_L$ | $-4.48\times10^7$, $-7.56\times10^7$ rad/s ($-7.13$ MHz, $-12.0$ MHz) |
| Pole | $-G_I/C_c$ | $-4.11\times10^5$ rad/s ($-65.4$ kHz) |
| Pole | $-g_{ds7}/C_{gd7}$ | $-4.15\times10^9$ rad/s ($-661$ MHz, negligible) |

### Step 6 — Remarks on the definition and the model

1. **Exact complex zeros of the follower model**: Solving the exact two-node numerator $D(s) + g_{mI}(g_{mII}-sC_c) = 0$ gives the complex-conjugate pair $(-3.29 \pm j4.80)\times10^7$ rad/s ($-5.24 \pm j7.64$ MHz), with magnitude $\omega_n = |z| = 5.82\times10^7$ rad/s ($9.26$ MHz) and damping ratio $\zeta = 0.57$ (dropping $G_I, G_{II}$ leaves $s^2C_cC_L + sC_c(g_{mII}-g_{mI}) + g_{mI}g_{mII} = 0$, whose roots are $(-3.22 \pm j4.85)\times10^7$ rad/s, $\zeta = 0.55$).
2. **Open-loop PSRR definition**: If PSRR is instead defined as the open-loop ratio $A_v/A_{\mathrm{supply}}$, the common denominator $D(s)$ cancels and the two follower zeros are replaced by the RHP zero of $A_v$ at $+g_{mII}/C_c = +3.02\times10^8$ rad/s ($+48.1$ MHz); the low-frequency values and all poles remain identical.
3. **Tail-transistor $g_{ds5}$ path**: The two-node model omits M5's output conductance $g_{ds5}$. In the full transistor circuit, $V_{SS}$ ripple injected through $g_{ds5}$ raises M1/M2's common source, reduces $I_{D1}=I_{D2}$ by $\frac{1}{2}g_{ds5}v_{ss}$, raises $V_{D1}$ and $V_1$ by $\frac{g_{ds5}}{2g_{m3}}v_{ss}$, and lowers $I_{D6}$ by $g_{m6}\frac{g_{ds5}}{2g_{m3}}v_{ss}$—opposing the $+g_{ds7}v_{ss}$ injection from M7. Because this design is ratio-matched ($g_{m6}/g_{m3} = 10$ and $g_{ds5}/g_{ds7} = 1/5$), $g_{m6}g_{ds5}/(2g_{m3}) = g_{ds7}$ cancels to first order, raising $\mathrm{PSRR}^-(0)$ to $\approx 110\text{--}125$ dB ($\approx 124$ dB with the textbook small-signal parameters) and shifting its low-frequency pole down into the $\approx -0.75$ to $-3$ kHz range ($-751$ Hz with the textbook parameters), while leaving the curve above a few hundred kilohertz unchanged.
4. **Fixed-bias assumption**: In the real circuit, M9 and M8 form a resistive divider across $V_{DD}-V_{SS}$ with $\Delta V_{GS8}/\Delta(V_{DD}-V_{SS}) = (g_{m9}+g_{ds9})/(g_{m8}+g_{ds8}+g_{m9}+g_{ds9}) \approx 0.405$. Because the design is ratio-matched ($S_6/S_4 = 2S_7/S_5$), the resulting mirrored current shifts in M5 and M7 largely cancel at the output, justifying the fixed-bias approximation specified in the problem.
