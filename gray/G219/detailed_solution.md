# Detailed solution - G219

Apply the zero-value time-constant method to the source follower $M_1$ driving the common-source stage $M_2$. Compared with the MOS "Darlington", the drain of $M_1$ is at ac ground, so $C_{gd1}$ runs from the input node to ground (no Miller multiplication) and $C_{db1}$ is shorted. The nodes are $g_1$, $s_1$ (source of $M_1$, gate of $M_2$) and the output.

### Step 1 — Device parameters

With the square-law model ($\lambda = 0$, $\gamma = 0$) and $W/L_{\text{eff}} = 100\ \mu\mathrm{m}/1.6\ \mu\mathrm{m} = 62.5$,
$$
g_m = \sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D},
$$
giving
$$
g_{m1} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(50\ \mu\mathrm{A})} = 0.612\ \mathrm{mA/V}\;\Bigl(\frac{1}{g_{m1}} = 1.63\ \mathrm{k\Omega}\Bigr),
$$
$$
g_{m2} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(1\ \mathrm{mA})} = 2.74\ \mathrm{mA/V},
$$
$$
C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.7\ \mathrm{fF}.
$$
At low frequency, because $I_{D1}$ is an ideal current source and $M_2$'s gate draws no current, $M_1$ is an unloaded unity-gain source follower ($v_{s1}/v_i = 1$), and the low-frequency voltage gain is $v_o/v_i = -g_{m2}R_L = -8.22$.

### Step 2 — Zero-value resistances

Set $v_i = 0$ and open-circuit all capacitors except the one under test:

- $C_{gs1}$ ($g_1$ to $s_1$): apply a test current $i_x$ across $C_{gs1}$ (into $g_1$ and out of $s_1$). Since $I_{D1}$ is an ideal current source and $M_2$'s gate is open, KCL at $s_1$ forces the return current entirely through $M_1$'s channel ($g_{m1}v_{gs1} = i_x$), so $R_{gs1} = v_{gs1}/i_x = 1/g_{m1} = 1.63\ \mathrm{k\Omega}$, independent of $R_S$ (even though $v_{g1} = i_x R_S$).
- $C_{gd1}$ ($g_1$ to ac ground): the gate node sees only $R_S = 100\ \mathrm{k\Omega}$.
- $C_{sb1}$ and $C_{gs2}$ ($s_1$ to ground): with no gate current into $M_1$, $v_{g1} = 0$ and node $s_1$ is the unloaded follower output, giving $1/g_{m1} = 1.63\ \mathrm{k\Omega}$.
- $C_{gd2}$ ($s_1$ to output): with $R_A = 1/g_{m1}$ at $s_1$ and only $M_2$ driving the output,
$$
R_{gd2} = R_A + R_L + g_{m2}R_LR_A = 1.63 + 3 + 13.4\ \mathrm{k\Omega} = 18.0\ \mathrm{k\Omega}.
$$
- $C_{db2}$ (output to ground): $R_L = 3\ \mathrm{k\Omega}$. ($C_{db1}$ has both ends at ac ground; $C_{sb2}$ is shorted since $M_2$'s source and body are both grounded.)

### Step 3 — Sum of time constants

| Capacitor | Value | Resistance | Time constant |
|---|---|---|---|
| $C_{gs1}$ | 74.7 fF | 1.63 kΩ | 0.122 ns |
| $C_{gd1}$ | 14 fF | 100 kΩ | 1.400 ns |
| $C_{sb1}$ | 180 fF | 1.63 kΩ | 0.294 ns |
| $C_{gs2}$ | 74.7 fF | 1.63 kΩ | 0.122 ns |
| $C_{gd2}$ | 14 fF | 18.0 kΩ | 0.253 ns |
| $C_{db2}$ | 200 fF | 3 kΩ | 0.600 ns |

Summing the unrounded intermediate time constants gives
$$
T_0 = 2.79\ \mathrm{ns},\qquad f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 57\ \mathrm{MHz}.
$$

### Step 4 — Interpretation

An exact nodal analysis gives $f_{-3\text{dB}} \approx 83.2\ \mathrm{MHz}$ ($\approx 83\ \mathrm{MHz}$): the leading poles form a complex conjugate pair at $-31.5 \pm j57.1\ \mathrm{MHz}$ (with a third real pole at $-365\ \mathrm{MHz}$), producing mild $1.4\ \mathrm{dB}$ peaking near $47\ \mathrm{MHz}$, so the zero-value sum is conservative because no single time constant dominates. Grounding $M_1$'s drain removes the Miller multiplication of $C_{gd1}$, which dominated the "Darlington" (925 kΩ, 12.9 ns), so the zero-value bandwidth estimate rises from 10.7 MHz to 57 MHz with the same low-frequency gain ($-8.22$).
