# Detailed solution - A288

Use the standard inspection result for the resistance looking into the source of a common-gate (cascode) transistor whose drain is loaded by $R_D$, and identify $R_D$ for each cascode device. We adopt the usual inspection port convention: all transistors operate in saturation, each cascode source is driven independently with M1 and M2 removed, body effect is neglected, and $g_m r_{ds} \gg 1$. With M1 and M2 removed, the tail node (M5 drain) connects only to $r_{ds5}$ to ac ground and the zero-current gates of MC1/MC2 through the dc voltage source $V_{Bias}$, so no ac current enters the tail node and the gates of MC1 and MC2 sit at ac ground.

### Step 1 — Source resistance of a cascode device

Drive the source of an n-channel common-gate transistor (gate at ac ground) with a test voltage $v_x$ and test current $i_x$ entering the source. Because the gate draws zero current, the same current $i_x$ leaves the drain and flows through the drain load $R_D$ to ac ground, so $v_d = i_x R_D$. Writing KCL at the drain with $v_{gs} = -v_x$:

$$
i_x = g_m v_x + \frac{v_x - i_x R_D}{r_{ds}} \;\Rightarrow\; R_s = \frac{v_x}{i_x} = \frac{r_{ds} + R_D}{1 + g_m r_{ds}}.
$$

Thus a low drain load ($R_D \ll r_{ds}$) yields $R_s \approx 1/g_m$, whereas a cascode-level drain load of order $g_m r_{ds}^2$ yields $R_s$ of order $r_{ds}$.

### Step 2 — Resistance looking into the source of MC1

MC1's drain feeds the input of the wide-swing p-channel cascode current mirror formed by M3 and MC3: the gates of M3/M4 connect directly to the drain of MC3, while the gates of MC3/MC4 sit at ac ground ($V_{PBias2}$) and the source of M3 is at ac ground ($V_{DD}$).

To find the drain load $R_{D,C1}$ looking into the drain of MC3, inject a test current $i_d$ upward into the MC3 drain (voltage $v_d = v_{g3}$). Since the M3/M4 gates draw no current, the same current $i_d$ exits MC3's source into M3's drain (node voltage $v_{sC3}$). From the small-signal models of MC3 and M3:

$$
i_d = -g_{mC3} v_{sC3} + \frac{v_d - v_{sC3}}{r_{dsC3}} \;\Rightarrow\; v_{sC3} = \frac{v_d - i_d r_{dsC3}}{1 + g_{mC3} r_{dsC3}},
$$

$$
i_d = g_{m3} v_d + \frac{v_{sC3}}{r_{ds3}} \;\Rightarrow\; R_{D,C1} = \frac{v_d}{i_d} = \frac{r_{ds3} + r_{dsC3} + g_{mC3} r_{ds3} r_{dsC3}}{1 + g_{m3} r_{ds3}(1 + g_{mC3} r_{dsC3})} \approx \frac{1}{g_{m3}}.
$$

Intuitively, negative shunt feedback from the MC3 drain to the M3 gate divides the open-loop cascode resistance $r_{ds3} + r_{dsC3} + g_{mC3} r_{ds3} r_{dsC3}$ by $1 + g_{m3} r_{ds3}(1 + g_{mC3} r_{dsC3})$, so the mirror input behaves like a diode-connected device of resistance $R_{D,C1} \approx 1/g_{m3}$. Substituting into the Step 1 formula with $1/g_{m3} \ll r_{dsC1}$ and $g_{mC1} r_{dsC1} \gg 1$ gives

$$
R_{s,C1} \approx \frac{r_{dsC1} + 1/g_{m3}}{1 + g_{mC1} r_{dsC1}} \approx \frac{1}{g_{mC1}}.
$$

### Step 3 — Resistance looking into the source of MC2

With $v_{o1}$ open-circuited and MC1's source open (no excitation on the left branch, so $v_{g4} = v_{dC1} = 0$), both M4's gate and MC4's gate ($V_{PBias2}$) are at ac ground. MC2's drain therefore sees only the output resistance of the p-channel cascode MC4 stacked on M4:

$$
R_{D,C2} = r_{ds4} + r_{dsC4} + g_{mC4} r_{dsC4} r_{ds4} \approx g_{mC4} r_{dsC4} r_{ds4}.
$$

Substituting $R_{D,C2}$ into Step 1 and applying $g_m r_{ds} \gg 1$:

$$
R_{s,C2} = \frac{r_{dsC2} + r_{ds4} + r_{dsC4} + g_{mC4} r_{dsC4} r_{ds4}}{1 + g_{mC2} r_{dsC2}} \approx \frac{g_{mC4} r_{dsC4} r_{ds4}}{g_{mC2} r_{dsC2}} = r_{ds4}\cdot\frac{g_{mC4} r_{dsC4}}{g_{mC2} r_{dsC2}} \sim r_{ds},
$$

that is, $r_{ds4}$ scaled by the ratio of the two cascode devices' intrinsic gains. Looking into MC2's source therefore presents a high resistance of the order of one drain–source resistance $r_{ds}$, not $1/g_{mC2}$: the open, high-impedance output node is reflected back through MC2 attenuated only by MC2's intrinsic gain $g_{mC2} r_{dsC2}$.
