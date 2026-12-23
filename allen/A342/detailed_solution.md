# Detailed solution - A342

Each output of this push–pull folded-cascode op amp is driven from two directions: one folded input current arrives from above through a p-channel cascode, and a second folded input current, of opposite sign, is mirrored to the n-channel wide-swing cascode current sink below. We analyze the small-signal low-frequency response ($C_L$ open) assuming all devices operate in saturation, $g_{mN} = g_{mP} = g_m$, $r_{dsN} = r_{dsP} = r_{ds}$ with $g_m r_{ds} \gg 1$, negligible body effect, 1:1 current mirrors, and all bias nodes ($V_{DD}, V_{PB1}, V_{PB2}, V_{NB1}, V_{NB2}$) at ac ground. Using the Norton method, we find the short-circuit output currents, determine the output resistance from the cascode formula, and multiply them to obtain the differential gain.

### Step 1 — Input currents

The input devices M1 and M2 have their gates at $v_{IN}^+ = +v_{in}/2$, while M3 and M4 have their gates at $v_{IN}^- = -v_{in}/2$; all four share the tail current source M5. By differential symmetry, the common-source node above M5 is an ac ground, so each device has $v_{gs} = \pm v_{in}/2$ and small-signal drain current

$$
i_1 = i_2 = +0.5\,g_m v_{in},\qquad i_3 = i_4 = -0.5\,g_m v_{in}.
$$

### Step 2 — Short-circuit output currents (push–pull paths)

The input drains connect to four folding nodes at the sources of p-channel cascodes M16 (M1/M14), M8 (M2/M6), M17 (M3/M15), and M9 (M4/M7). Because the upper bias current sources M6, M7, M14, and M15 have ac-grounded gates, an increase in an input drain current is drawn from the corresponding cascode ($i_{\text{cascode}} \approx -i_{\text{in}}$).

Short both outputs ($v_{OUT}^+ = v_{OUT}^- = 0$) to find the short-circuit currents entering each output node:

- **Direct path to $v_{OUT}^+$ (M4 $\to$ M9):** With $v_{OUT}^+ = 0$, the resistance looking into the source of M9 is $R_{s9} = (g_m + 1/r_{ds})^{-1} \approx 1/g_m$, much smaller than the folding-node resistance $r_{ds7} \parallel r_{ds4} = r_{ds}/2$. The current-division fraction into M9 is therefore
  $$
  k_{\text{direct}} = \frac{r_{ds}/2}{r_{ds}/2 + R_{s9}} = \frac{g_m r_{ds} + 1}{g_m r_{ds} + 3} \approx \frac{r_{ds}/2}{r_{ds}/2 + 1/g_m} \approx 1.
  $$
  Since $i_4 = -0.5\,g_m v_{in}$, M9 carries $i_9 \approx -i_4 = +0.5\,g_m v_{in}$ downward into $v_{OUT}^+$.
- **Mirror path to $v_{OUT}^+$ (M1 $\to$ M16 $\to$ M10/M12 $\to$ M11/M13):** M16's drain drives the input of the 1:1 wide-swing cascode mirror (the drain of M10 tied to the gates of M12 and M13). Equating $i_{d10} = i_{d12}$ gives the mirror input resistance
  $$
  R_{in,\mathrm{mirror}} = \frac{r_{ds}(g_m r_{ds} + 2)}{(g_m r_{ds})^2 + g_m r_{ds} + 1} \approx \frac{1}{g_m},
  $$
  so the resistance looking into M16's source is $R_{s16} = (r_{ds} + R_{in,\mathrm{mirror}})/(1 + g_m r_{ds}) \approx 1/g_m \ll r_{ds}/2$. Hence $k_{16} \approx 1$, and M16 delivers $i_{16} \approx -i_1 = -0.5\,g_m v_{in}$ into M10/M12. With $v_{OUT}^+ = 0$, the 1:1 cascode mirror transfers this current with short-circuit gain $\dfrac{g_m r_{ds}(g_m r_{ds} + 1)}{(g_m r_{ds})^2 + g_m r_{ds} + 1} \approx 1$, so M11/M13 sinks $0.5\,g_m v_{in}$ less from $v_{OUT}^+$ ($i_{11} \approx -0.5\,g_m v_{in}$), which adds another $+0.5\,g_m v_{in}$ into $v_{OUT}^+$.
- **Output $v_{OUT}^-$:** By symmetry, M2 through M8 and M3 through M17 into the mirror M18/M20 $\to$ M19/M21 each contribute $-0.5\,g_m v_{in}$.

Combining both push–pull paths gives the net short-circuit currents into the outputs:

$$
i_{o+} = i_9 - i_{11} \approx +g_m v_{in},\qquad i_{o-} = i_8 - i_{19} \approx -g_m v_{in}.
$$

### Step 3 — Output resistance

Set $v_{in} = 0$ and apply a differential test current ($+i_t$ into $v_{OUT}^+$, $-i_t$ into $v_{OUT}^-$). By differential symmetry, the common-source node of M1–M4 is an ac ground, so M4 presents $r_{ds4} = r_{ds}$ to ac ground. Meanwhile, the mirror-input branch M1/M16/M10/M12 is unexcited (no signal couples back from $v_{OUT}^+$ to the gate of M13 at low frequency), so both M11 and M13 have ac-grounded gates.

Applying the cascode output-resistance formula $R_{\text{casc}} = r_{ds,\text{top}} + R_S(1 + g_{m,\text{top}} r_{ds,\text{top}})$:

- Looking up from $v_{OUT}^+$, M9 sits on the folding node with $R_S = r_{ds7} \parallel r_{ds4} = r_{ds}/2$:
  $$
  R_{up} = r_{ds} + \frac{r_{ds}}{2}(1 + g_m r_{ds}) = \frac{g_m r_{ds} + 3}{2}\,r_{ds} \approx \frac{g_m r_{ds}^2}{2}.
  $$
- Looking down from $v_{OUT}^+$, the cascode mirror output M11 sits over M13 with $R_S = r_{ds13} = r_{ds}$:
  $$
  R_{dn} = r_{ds} + r_{ds}(1 + g_m r_{ds}) = (g_m r_{ds} + 2)\,r_{ds} \approx g_m r_{ds}^2.
  $$

Taking the parallel combination yields the per-output resistance $R_{out}$ and the differential output resistance $R_{out,d} = 2 R_{out}$:

$$
R_{out} = R_{up} \parallel R_{dn} = \frac{(g_m r_{ds} + 2)(g_m r_{ds} + 3)}{3 g_m r_{ds} + 7}\,r_{ds} \approx \frac{g_m r_{ds}^2}{3},\qquad
R_{out,d} = 2 R_{out} \approx \frac{2}{3}\,g_m r_{ds}^2 .
$$

### Step 4 — Differential voltage gain

Multiplying the short-circuit output currents by $R_{out}$ gives

$$
v_{OUT}^\pm = i_{o\pm} R_{out} \approx \pm g_m v_{in}\,\frac{g_m r_{ds}^2}{3} = \pm\frac{(g_m r_{ds})^2}{3}\,v_{in},
$$

$$
A_{vd} = \frac{v_{OUT}^+ - v_{OUT}^-}{v_{in}} \approx \frac{2}{3}(g_m r_{ds})^2 .
$$

This is twice the gain of a class A folded-cascode op amp, $(g_m r_{ds})^2/3$, because the push–pull paths deliver both input currents to each output while maintaining the same output resistance. Exact symbolic nodal analysis of the 21-transistor small-signal circuit yields $A_{vd} = \tfrac{2}{3}(g_m r_{ds})^2 + \tfrac{4}{9} g_m r_{ds} - \tfrac{19}{27} + O\!\left((g_m r_{ds})^{-1}\right)$ (for example, $0.675\,(g_m r_{ds})^2$ at $g_m r_{ds} = 50$ and $0.671\,(g_m r_{ds})^2$ at $g_m r_{ds} = 100$, approaching $\tfrac{2}{3} \approx 0.67$), confirming the analytical result.

| Quantity | Differential | Per output |
|---|---|---|
| Voltage gain | $\tfrac{2}{3}(g_m r_{ds})^2$ | $\pm\tfrac{1}{3}(g_m r_{ds})^2$ |
| Output resistance | $\tfrac{2}{3} g_m r_{ds}^2$ | $\tfrac{1}{3} g_m r_{ds}^2$ |
