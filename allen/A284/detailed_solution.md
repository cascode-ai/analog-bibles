# Detailed solution - A284

Compare the two op amps by tracing how a small positive-supply ripple $v_{dd}$ reaches the gate of M6 (node $v_1$) and from there propagates to $v_{out}$. Let $G_I = g_{ds2} + g_{ds4}$ and $G_{II} = g_{ds6} + g_{ds7}$, with all transistors in saturation and $V_{BIAS}$ referenced to $V_{SS}$ (ac ground) so that $v_{gs5} = v_{gs7} = v_{gs9} = v_{gs10} = 0$. Define the open-loop rejection ratio as $\mathrm{PSRR}^+ = A_v / A_{dd}$, where $A_v = v_{out}/v_{in}$ and $A_{dd} = v_{out}/v_{dd}$ (in the unity-gain follower measurement drawn in [Fig. 1], $v_{dd}/v_{out}|_{\mathrm{CL}} = (1 + A_v)/A_{dd}$, which agrees with $A_v/A_{dd}$ below $GB$ and also reaches $\approx 0$ dB near $GB$ when $A_{dd} \approx 1$).

### Step 1 — Why M6's gate tracks $V_{DD}$

In both circuits, the gate of M6 (node $v_1$) tracks the positive-supply ripple $v_{dd}$ at low and medium frequencies:

- **Open-loop view:** The first-stage active load M3–M4 is referenced to $V_{DD}$. For a matched differential pair ($g_{ds1} = g_{ds2}$, $g_{ds3} = g_{ds4}$) with $v_{in} = 0$, the diode node of M3 follows $v_{dd}$, so M1 draws $g_{ds1}v_{dd}$ which M3–M4 mirrors into node $v_1$; balancing currents at $v_1$ gives $g_{ds1}v_{dd} + g_{ds4}(v_{dd} - v_1) = g_{ds2}v_1$, hence $v_1 \approx v_{dd}$.
- **Closed-loop view (unity-gain follower):** Negative feedback holds $v_{out} \approx 0$ at low frequency, so M7 forces an essentially constant drain current through M6. Fixed saturation current implies fixed $V_{SG6}$ to first order, so M6's gate moves with its source: $v_1 = v_{g6} \approx v_{dd}$.

The key difference between [Fig. 1] and [Fig. 2] is whether the compensation capacitor $C_c$ couples this $V_{DD}$-tracking node to $v_{out}$.

### Step 2 — Standard Miller op amp ([Fig. 1])

In [Fig. 1], $C_c$ connects node $v_1$ directly to $v_{out}$. Using the two-node small-signal model (with first-stage injection $G_I v_{dd}$ at $v_1$ and $(g_{m6} + g_{ds6})v_{dd}$ from M6 into $v_{out}$, and letting $C_{fb} = C_c + C_{gd6} \approx C_c$):

$$
G_I(v_1 - v_{dd}) + s C_I v_1 + s C_c(v_1 - v_{out}) = 0, \qquad
(g_{m6} - s C_c)v_1 + (G_{II} + s C_c + s C_{II})v_{out} = (g_{m6} + g_{ds6})v_{dd}.
$$

Solving for $A_{dd,1} = v_{out}/v_{dd}$ and forming $\mathrm{PSRR}^+_1 = A_{v,1}/A_{dd,1}$ (where the shared denominator $D_1(s) \approx G_I G_{II} + s C_c g_{m6} + s^2 C_c C_{II}$ cancels, and $g_{m6} \gg g_{ds6}, G_I$, $C_c \gg C_I$):

$$
A_{dd,1}(s) \approx \frac{G_I g_{ds6} + s C_c g_{m6}}{D_1(s)}, \qquad
\mathrm{PSRR}^+_1(s) \approx \frac{g_{m1}g_{m6}}{G_I g_{ds6}} \cdot \frac{1 - s C_c / g_{m6}}{1 + s\,\dfrac{C_c g_{m6}}{G_I g_{ds6}}}.
$$

Physically, as frequency rises above $\omega_{p,\mathrm{PSRR}1} \approx G_I g_{ds6}/(C_c g_{m6})$ (right near the op amp's open-loop dominant pole $G_I G_{II}/(C_c g_{m6})$), $C_c$ shorts M6's gate to its drain. M6 then behaves like a diode-connected PMOS biased by constant current sink M7, so $v_{out}$ tracks $v_{dd}$ with $A_{dd,1} \approx 1$. Consequently, $\mathrm{PSRR}^+_1$ rolls off at −20 dB/decade from near the dominant pole and drops to $\approx 0$ dB around $GB = g_{m1}/C_c$.

### Step 3 — Cascode (common-gate) compensated op amp ([Fig. 2])

In [Fig. 2], $C_c$ is removed from M6's gate and connected instead from $v_{out}$ to the source of the n-channel common-gate transistor M8 ($v_{s8}$).

1. **Isolation of $C_c$ from $v_{dd}$:** M8's gate is held at fixed $V_{Bias}$ (ac ground) and its source is biased by constant current sink M10, so $v_{s8}$ is a low-impedance node ($\approx 1/g_{m8}$) referenced to ac ground rather than $V_{DD}$. KCL at M8's source gives
   $$
   (g_{m8} + g_{ds8} + g_{ds10} + s C_c)\,v_{s8} = g_{ds8}\,v_1 + s C_c\,v_{out}.
   $$
   Hence ripple at M6's gate ($v_1$, which is M8's drain) reaches M8's source only through $r_{ds8}$, attenuated by $\approx g_{ds8}/g_{m8} = 1/(g_{m8}r_{ds8})$. Meanwhile, the displacement current $s C_c(v_{out} - v_{s8}) \approx s C_c v_{out}$ still passes through M8's channel into node $v_1$ to provide Miller pole splitting, without creating a direct $v_1$-to-$v_{out}$ coupling path for $v_{dd}$.
2. **Role of the M9–M11–M12 branch (and low-frequency PSRR⁺):** M12's drain connects to **M8's drain** (the high-impedance node $v_1$), not to M8's source. Its small-signal current entering $v_1$ is
   $$
   i_{sd12} = g_{m12}(v_{dd} - v_{g11}) + g_{ds12}(v_{dd} - v_1).
   $$
   The $g_{ds12}(v_{dd} - v_1)$ term simply adds $g_{ds12}$ to the first-stage conductance $G'_I = G_I + g_{ds12}$ (and nearly vanishes when $v_1 \approx v_{dd}$). For the mirrored term, diode M11 forces M9's drain to follow $V_{DD}$ ($v_{g11} \approx v_{dd}$), so uncascoded M9 draws $i_{d9} \approx g_{ds9}v_{dd}$, which M11–M12 mirrors into node $v_1$ as $(g_{m12}/g_{m11})g_{ds9}v_{dd}$. Because M10 is cascoded by M8 (its drain $v_{s8}$ stays near ac ground, so $i_{d10} \approx 0$), this current is not cancelled by M10.
3. **Transfer function and residual paths:** Including $G'_I = G_I + g_{ds12}$, $C_{gd6}$, $C_I$, finite $r_{ds8}$, and $g_{ds9}$ (for $\omega \ll g_{m8}/C_c$ where M8 acts as a near-unity current buffer), the supply-to-output numerator becomes
   $$
   \mathrm{num}(A_{dd,2}) \approx G'_I g_{ds6} - \frac{g_{m12}}{g_{m11}} g_{ds9} g_{m6} + s\left(C_{gd6} + C_I + C_c\frac{g_{ds8}}{g_{m8}}\right)g_{m6},
   $$
   while the mid-band denominator is still $D_2(s) \approx s C_c g_{m6}$ (giving the same dominant pole and $GB$).
   - **Low frequency:** Under the textbook ideal-bias assumption ($g_{ds9} \to 0$, or if M9 is cascoded just like M10), $\mathrm{PSRR}^+_2(0) \approx g_{m1}g_{m6}/(G'_I g_{ds6})$, comparable to [Fig. 1]'s $g_{m1}g_{m6}/(G_I g_{ds6})$. In the literal schematic with finite $r_{ds9}$, the uncancelled M9→M11–M12 current can dominate the dc numerator and limit low-frequency $\mathrm{PSRR}^+_2(0)$ to roughly $g_{m1}/[(g_{m12}/g_{m11})g_{ds9}]$, until [Fig. 1]'s much earlier roll-off crosses below it.
   - **Medium and high frequency (around $GB$):** Because $C_c$ is gone from the direct $v_1$-to-$v_{out}$ coupling path, $A_{dd,2}$ drops from $\approx 1$ ([Fig. 1]) to roughly
     $$
     A_{dd,2} \approx \frac{C_{gd6} + C_I}{C_c} + \frac{g_{ds8}}{g_{m8}} \ll 1.
     $$
     When $C_I$ and $g_{ds8}/g_{m8}$ are negligible, $A_{dd,2} \approx C_{gd6}/C_c$, improving PSRR⁺ around $GB$ by roughly $C_c/C_{gd6}$ (limited in practice by $C_I$ and $g_{m8}r_{ds8}$). At still higher frequencies above $|p_2|$ (while $\omega \ll g_{m8}/C_c$ and $C_{gs6}$ couples M6's gate to $V_{DD}$), $C_c$ shunts $v_{out}$ to ac ground in parallel with $C_{II}$, giving a capacitive feedthrough of order $C_{gd6}/(C_c + C_{II})$.

### Step 4 — Conclusion

**[Fig. 2]** has the higher (better) PSRR⁺ across medium and high frequencies, because returning $C_c$ to the fixed-voltage, low-impedance source of the common-gate transistor M8 breaks the direct capacitive coupling from M6's $V_{DD}$-tracking gate to the output. (Cascoding M9 in [Fig. 2] ensures that low-frequency PSRR⁺ also remains comparable to [Fig. 1].) As a side benefit, feeding $C_c$ through the common-gate buffer M8 removes the feedforward path through $C_c$ that creates the RHP zero in [Fig. 1], replacing it with an LHP zero near $-g_{m8}/C_c$.
