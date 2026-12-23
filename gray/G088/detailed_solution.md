# Detailed solution - G088

The circuit is a differential pair with an active current-mirror load in which every branch is cascoded. Its unloaded small-signal voltage gain therefore takes the Norton form $v_o/v_i = G_m R_o$. Because the cascodes pass the signal currents through and the cascode mirror $M_5$–$M_8$ copies the left-branch current with unity gain (to within order $(g_{mp}r_{op})^{-2}$), $G_m \approx g_{m1}$. The output resistance is the parallel combination of the cascode resistance looking down into $M_4$ and the cascode resistance looking up into $M_6$, each of order $g_mr_o^2$.

### Step 1 — DC operating point, saturation check, and small-signal parameters

At balanced quiescent bias ($V_I = 0$, $V_O = V_{D5}$) with an ideal tail source $I_{TAIL} = 100\ \mu\mathrm{A}$, all eight transistors carry $I_D = I_{TAIL}/2 = 50\ \mu\mathrm{A}$. Because $X_d = 0$, the effective channel lengths are fixed at $L_{\text{eff},n} = 0.76\ \mu\mathrm{m}$ and $L_{\text{eff},p} = 0.64\ \mu\mathrm{m}$. From the saturation square-law model (carrying unrounded intermediates with the stated parameters $k'_n = 127\ \mu\mathrm{A/V^2}$, $k'_p = 57.6\ \mu\mathrm{A/V^2}$, $\lambda_n = 0.105\ \mathrm{V^{-1}}$, $\lambda_p = 0.0625\ \mathrm{V^{-1}}$),

$$
V_{ov} = \sqrt{\frac{2I_D}{k'(W/L_{\text{eff}})}}, \qquad g_m = \sqrt{2k'\frac{W}{L_{\text{eff}}}I_D}, \qquad r_o = \frac{1}{\lambda I_D}:
$$

| Device group | $W/L_{\text{eff}}$ | $V_{ov}$ (V) | $g_m$ (mA/V) | $r_o$ (kΩ) | $g_mr_o$ |
|---|---|---|---|---|---|
| n-channel $M_1$–$M_4$ | $50/0.76 = 65.79$ | 0.109 | 0.914 | 190.5 | 174.1 |
| p-channel $M_5$–$M_8$ | $100/0.64 = 156.25$ | 0.105 | 0.949 | 320.0 | 303.6 |

**Saturation check:** With $V_{tn} = 0.7\ \mathrm{V}$ and $V_{ov,n} = 0.109\ \mathrm{V}$, $M_3$ and $M_4$ require $V_{GS3} = V_{GS4} = 0.809\ \mathrm{V}$. Since the $1.3\ \mathrm{V}$ battery holds their gates $1.3\ \mathrm{V}$ above the common-source node,

$$
V_{DS1} = V_{DS2} = 1.3\ \mathrm{V} - V_{GS3} = 1.3 - 0.809 = 0.491\ \mathrm{V} > V_{ov,n} = 0.109\ \mathrm{V},
$$

so $M_1$ and $M_2$ are safely in saturation. On the p-channel side, $M_7$ and $M_5$ are diode-connected with $V_{SD7} = V_{SD5} = |V_{tp}| + V_{ov,p} = 0.805\ \mathrm{V} > V_{ov,p}$, matched $V_{GS}$ on $M_5, M_6$ sets $V_{SD8} = V_{SD7} = 0.805\ \mathrm{V} > V_{ov,p}$, and at balanced output $V_O = V_{D5} = V_{\text{SUP}} - 1.61\ \mathrm{V}$, $M_6$, $M_3$, and $M_4$ are also in saturation provided $V_{\text{SUP}} - V_I \ge 1.40\ \mathrm{V}$.

*(Note: if unrounded $k'_n = \mu_n\varepsilon_{ox}/t_{ox} = 126.6\ \mu\mathrm{A/V^2}$, $k'_p = 57.55\ \mu\mathrm{A/V^2}$, and $\lambda_n = 0.08/0.76 = 0.1053\ \mathrm{V^{-1}}$ are recomputed from the parenthetical physical data, one gets $g_{mn} = 0.913\ \mathrm{mA/V}$, $r_{on} = 190.0\ \mathrm{k\Omega}$, $g_{mn}r_{on} = 173.4$, $g_{mp} = 0.948\ \mathrm{mA/V}$, $r_{op} = 320.0\ \mathrm{k\Omega}$, and $g_{mp}r_{op} = 303.5$; the final results change by less than 0.6%.)*

### Step 2 — Effect of the 1.3-V battery and resistance looking down into $M_4$

In [Fig. 1], the input $v_i$ is applied single-endedly to $M_1$ (with $M_2$'s gate grounded), and the single-ended active-load output makes the circuit asymmetric. Consequently, the common-source tail node $v_s$ is **not** at ac ground: even with $v_o = 0$, $v_s \approx +v_i/2$, and when $v_o$ is unloaded (or driven by a test voltage $v_t$ during the $R_o$ test), $v_s$ moves further via $r_{o2}$. Because the ideal $1.3\ \mathrm{V}$ battery ties the cascode gates to the tail node, $v_{g3} = v_{g4} = v_s$ in small-signal ac.

Nevertheless, the battery coupling has **zero** effect on $R_o$ and $v_o/v_i$. Because $I_{TAIL}$ is ideal, KCL at the tail node enforces $i_{d1} + i_{d2} = 0$, and zero MOS gate current enforces $i_{d3} = i_{d1} = -i_{d2} = -i_{d4} \equiv i_{\text{diff}}$. With matched NMOS parameters ($g_{mn}, g_{on} = 1/r_{on}$) and no body effect, subtracting the small-signal drain currents of $(M_1, M_2)$ and of $(M_3, M_4)$ eliminates both $v_s$ and $v_{g34}$ identically:

$$
2i_{\text{diff}} = i_{d1} - i_{d2} = g_{mn}v_i + g_{on}(v_{d1} - v_{d2}),
$$

$$
2i_{\text{diff}} = i_{d3} - i_{d4} = -(g_{mn} + g_{on})(v_{d1} - v_{d2}) + g_{on}(v_{d3} - v_o).
$$

Eliminating $v_{d1} - v_{d2}$ yields the exact NMOS-quad relation, completely independent of $v_s$ and $v_{g34}$:

$$
i_{\text{diff}} = \frac{g_{mn}(g_{mn} + g_{on})}{2(g_{mn} + 2g_{on})}v_i + \frac{g_{on}^2}{2(g_{mn} + 2g_{on})}(v_{d3} - v_o).
$$

To find the lower-half contribution to $R_o$, set $v_i = 0$ and apply a test voltage $v_o$ (noting $v_{d3} \ll v_o$ since node $d_3$ sits at the low-impedance diode side of the mirror). The test current drawn down into $M_4$ is

$$
i_{d4} = -i_{\text{diff}} \approx \frac{g_{on}^2}{2(g_{mn} + 2g_{on})}v_o = \frac{v_o}{2\bigl[r_{o4}(1 + g_{m4}r_{o2}) + r_{o2}\bigr]}.
$$

The factor of 2 in the denominator reflects the fact that $M_2$'s source sees $1/g_{m1}$ looking into $M_1$, which doubles the impedance looking down into $M_4$ alone. However, the equal and opposite current $i_{d3} = i_{\text{diff}} = -i_{d4}$ flows out of the diode side of the PMOS cascode mirror $M_5$–$M_8$ and is mirrored with gain $\alpha_m \approx 1$ into $M_6$, drawing an equal second current $i_{d4}$ out of the output node (just as in the uncascoded active-load stage). The two currents add to $2i_{d4}$, cancelling the factor of 2 and giving the effective lower-half resistance:

$$
R_{\text{down}} \approx r_{o4}(1 + g_{m4}r_{o2}) + r_{o2} = (190.5\ \mathrm{k\Omega})(1 + 174.1) + 190.5\ \mathrm{k\Omega} = 33.5\ \mathrm{M\Omega}.
$$

*(With unrounded physical constants $g_{mn} = 0.913\ \mathrm{mA/V}$, $r_{on} = 190.0\ \mathrm{k\Omega}$: $R_{\text{down}} = 33.3\ \mathrm{M\Omega}$.)*

### Step 3 — Resistance looking up into $M_6$

With the mirror input held fixed ($i_{d3} = 0$), the diode-connected $M_7$ and $M_5$ hold the gates of $M_8$ and $M_6$ at ac ground, so $M_8$ presents $r_{o8}$ as source degeneration to the common-gate cascode $M_6$:

$$
R_{\text{up}} \approx r_{o6}(1 + g_{m6}r_{o8}) + r_{o8} = (320.0\ \mathrm{k\Omega})(1 + 303.6) + 320.0\ \mathrm{k\Omega} = 97.8\ \mathrm{M\Omega}.
$$

*(With unrounded physical constants $g_{mp} = 0.948\ \mathrm{mA/V}$, $r_{op} = 320.0\ \mathrm{k\Omega}$: $R_{\text{up}} = 97.7\ \mathrm{M\Omega}$.)*

### Step 4 — Output resistance, voltage gain, and exact nodal check

Combining the two halves in parallel (using unrounded $R_{\text{down}} = 33.54\ \mathrm{M\Omega}$ and $R_{\text{up}} = 97.79\ \mathrm{M\Omega}$):

$$
R_o = R_{\text{down}}\,\|\,R_{\text{up}} = \frac{(33.54\ \mathrm{M\Omega})(97.79\ \mathrm{M\Omega})}{33.54\ \mathrm{M\Omega} + 97.79\ \mathrm{M\Omega}} = 24.98\ \mathrm{M\Omega} \approx 25\ \mathrm{M\Omega}.
$$

With the output shorted ($v_o = 0$), a positive $v_i$ at $M_1$'s gate produces $i_{d1} = i_{d3} \approx +g_{m1}v_i/2$, which $M_5$–$M_8$ mirrors as $+g_{m1}v_i/2$ flowing from $M_6$ into the output node. Simultaneously $i_{d2} = i_{d4} \approx -g_{m1}v_i/2$, meaning $M_4$ pulls $g_{m1}v_i/2$ less current out of $v_o$. The total short-circuit output current leaving the stage is therefore $i_{o,\text{sc}} \approx +g_{m1}v_i$, giving a non-inverting gain from the gate of $M_1$:

$$
\frac{v_o}{v_i} \approx g_{m1}R_o = (0.914\ \mathrm{mA/V})(24.98\ \mathrm{M\Omega}) = +2.28\times10^4 \approx +2.3\times10^4.
$$

**Exact nodal verification:** Solving all seven small-signal nodes directly (keeping $v_{g3} = v_{g4} = v_s$, finite mirror gain $\alpha_m = \frac{g_{mp}(g_{mp}+3g_{op})}{(g_{mp}+g_{op})(g_{mp}+2g_{op})} = 1 - 2.15\times10^{-5}$, and $v_{d3} = -2i_{\text{diff}}/(g_{mp}+g_{op})$) gives $R_o = 24.98\ \mathrm{M\Omega}$ and

$$
G_m \approx g_{m1}\frac{g_{mn} + g_{on}}{g_{mn} + 2g_{on}} = g_{m1}\!\left(1 - \frac{1}{g_{mn}r_{on} + 2}\right) = 0.909\ \mathrm{mA/V}, \qquad \frac{v_o}{v_i} = G_m R_o = +2.27\times10^4,
$$

which is 0.57% below $g_{m1}R_o$ due to finite $r_{o1,2}$ current division. (With unrounded $\mu C_{ox}$ and $\lambda_n = 0.08/0.76$, the exact nodal solution gives $R_o = 24.85\ \mathrm{M\Omega} \approx 24.9\ \mathrm{M\Omega}$ and $v_o/v_i = +2.26\times10^4$.) Compared with the uncascoded MOS active-load stage ($R_o = r_{on}\|r_{op} \approx 119\ \mathrm{k\Omega}$, $v_o/v_i \approx 109$), cascoding boosts both output resistance and voltage gain by roughly a factor of 200 because each branch's resistance is multiplied by its intrinsic gain $g_mr_o$.
