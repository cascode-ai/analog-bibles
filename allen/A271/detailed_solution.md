# Detailed solution - A271

This is a two-stage CMOS op amp consisting of an n-channel differential input pair (M1–M2) with a p-channel current-mirror active load (M3–M4), followed by a p-channel common-source second stage (M6) with an n-channel current-sink load (M7). At low frequency ($\omega \to 0$), the Miller compensation capacitor $C_c = 5\ \mathrm{pF}$ and the load capacitor $C_L = 20\ \mathrm{pF}$ behave as open circuits, and M6 draws zero gate current, so the two stages cascade without interstage loading: $A_{vd}(0) = A_{v1}A_{v2}$. Because all devices operate in saturation and the body effect is ignored, each transistor's small-signal transconductance and output conductance are

$$
g_m = \sqrt{2K'\left(\frac{W}{L}\right)I_D}, \qquad g_{ds} = \frac{1}{r_{ds}} = \lambda I_D.
$$

### Step 1 — First-stage differential gain $A_{v1}$

By differential symmetry, each transistor in the first stage (M1–M4) carries half of the tail current:

$$
I_{D1} = I_{D2} = I_{D3} = I_{D4} = \frac{I_5}{2} = \frac{45.7\ \mu\mathrm{A}}{2} = 22.85\ \mu\mathrm{A}.
$$

In [Fig. 1], the inverting input ($-$) drives the gate of M1 and the noninverting input ($+$) drives the gate of M2, so a balanced differential input $v_{in} = v_+ - v_- = v_{g2} - v_{g1}$ applies $v_{g1} = -v_{in}/2$ and $v_{g2} = +v_{in}/2$. Under the standard high-tail-resistance approximation (tail node at virtual ac ground), M1 produces a small-signal drain current $i_{d1} = -g_{m1}v_{in}/2$, which is mirrored 1:1 by M3–M4 (both $W/L = 10/1$) so M4 sources $i_{sd4} \approx -g_{m1}v_{in}/2$ into the first-stage output node $v_1$ (the drain of M2 and M4, feeding the gate of M6). Meanwhile, M2 sinks $i_{d2} = +g_{m2}v_{in}/2 = +g_{m1}v_{in}/2$ from node $v_1$. Applying KCL at node $v_1$, where the parallel output conductance is $g_{ds2} + g_{ds4}$, yields

$$
(g_{ds2} + g_{ds4})v_1 = i_{sd4} - i_{d2} = -\frac{g_{m1}}{2}v_{in} - \frac{g_{m1}}{2}v_{in} = -g_{m1}v_{in}
\;\Rightarrow\;
A_{v1} = \frac{v_1}{v_{in}} = -\frac{g_{m1}}{g_{ds2} + g_{ds4}}.
$$

Substituting the n-channel input-pair parameters ($K'_N = 110\ \mu\mathrm{A/V^2}$, $(W/L)_1 = 10$, $\lambda_N = 0.04\ \mathrm{V^{-1}}$) and p-channel mirror-load parameter ($\lambda_P = 0.05\ \mathrm{V^{-1}}$):

$$
g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.85\ \mu\mathrm{A})} \approx 224.21\ \mu\mathrm{S} \approx 224\ \mu\mathrm{S},
$$
$$
g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)\frac{I_5}{2} = (0.04 + 0.05)\ \mathrm{V^{-1}}(22.85\ \mu\mathrm{A}) = 2.0565\ \mu\mathrm{S} \approx 2.06\ \mu\mathrm{S},
$$
$$
A_{v1} = -\frac{224.21\ \mu\mathrm{S}}{2.0565\ \mu\mathrm{S}} \approx -109.02\ \mathrm{V/V} \approx -109\ \mathrm{V/V}
\qquad \left(R_{out1} = \frac{1}{g_{ds2} + g_{ds4}} \approx 486\ \mathrm{k\Omega}\right).
$$

### Step 2 — Second-stage gain $A_{v2}$

The second stage is a p-channel common-source amplifier M6 ($W/L = 100/1$, source at ac ground) loaded by the n-channel current sink M7 (dc gate bias, so ac $v_{gs7} = 0$), with both devices carrying $I_6 = I_7 = 228\ \mu\mathrm{A}$. Because $v_{sg6} = -v_1$, M6 pushes a small-signal current $i_{sd6} = -g_{m6}v_1$ into $v_{out}$. With $C_c$ and $C_L$ open at $\omega \to 0$, KCL at $v_{out}$ gives

$$
g_{m6}v_1 + (g_{ds6} + g_{ds7})v_{out} = 0
\;\Rightarrow\;
A_{v2} = \frac{v_{out}}{v_1} = -\frac{g_{m6}}{g_{ds6} + g_{ds7}}.
$$

Substituting the p-channel M6 parameters ($K'_P = 50\ \mu\mathrm{A/V^2}$, $(W/L)_6 = 100$, $\lambda_P = 0.05\ \mathrm{V^{-1}}$) and n-channel M7 parameter ($\lambda_N = 0.04\ \mathrm{V^{-1}}$):

$$
g_{m6} = \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228\ \mu\mathrm{A})} \approx 1.5100\ \mathrm{mS} \approx 1.51\ \mathrm{mS},
$$
$$
g_{ds6} + g_{ds7} = (\lambda_P + \lambda_N)I_6 = (0.05 + 0.04)\ \mathrm{V^{-1}}(228\ \mu\mathrm{A}) = 20.52\ \mu\mathrm{S} \approx 20.5\ \mu\mathrm{S},
$$
$$
A_{v2} = -\frac{1.5100\ \mathrm{mS}}{20.52\ \mu\mathrm{S}} \approx -73.59\ \mathrm{V/V} \approx -73.6\ \mathrm{V/V}
\qquad \left(R_{out2} = \frac{1}{g_{ds6} + g_{ds7}} \approx 48.7\ \mathrm{k\Omega}\right).
$$

### Step 3 — Overall gain and consistency check

Multiplying the two inverting stage gains produces a positive overall low-frequency differential voltage gain (using unrounded intermediates):

$$
A_{vd}(0) = A_{v1}A_{v2} = \frac{g_{m1}g_{m6}}{(g_{ds2} + g_{ds4})(g_{ds6} + g_{ds7})} = (-109.02)(-73.59) \approx 8.02 \times 10^3\ \mathrm{V/V} \approx 8.0 \times 10^3\ \mathrm{V/V},
$$
$$
20\log_{10}\!\left|A_{vd}(0)\right| = 20\log_{10}(8.023 \times 10^3) \approx 78.1\ \mathrm{dB} \approx 78\ \mathrm{dB}.
$$

**Consistency check:**
- Using the rounded reference current $I_{D1} = I_8 = 22.8\ \mu\mathrm{A}$ instead of $I_5/2 = 22.85\ \mu\mathrm{A}$ gives $g_{m1} \approx 224.0\ \mu\mathrm{S}$, $g_{ds2} + g_{ds4} = 2.052\ \mu\mathrm{S}$, $A_{v1} \approx -109.1\ \mathrm{V/V}$, and $A_{vd}(0) \approx 8.03 \times 10^3\ \mathrm{V/V}$ ($78.1\ \mathrm{dB}$), which rounds identically to $8.0 \times 10^3\ \mathrm{V/V}$ ($78\ \mathrm{dB}$).
- Solving the full four-node small-signal KCL system with finite tail conductance $g_{ds5} = \lambda_N I_5$ and finite mirror-node conductance $g_{m3} + g_{ds1} + g_{ds3}$ shifts $A_{v1}$ from $-109.0$ to $-108.6$ ($-0.4\%$) and gives $A_{vd}(0) \approx 7.99 \times 10^3\ \mathrm{V/V}$ ($78.1\ \mathrm{dB}$), confirming that the standard two-stage expression is accurate to better than $0.5\%$.
