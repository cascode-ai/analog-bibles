# Detailed solution - A193

In the figure M1 is not diode-connected: its drain is the input node and its gate is the common gate node G, which M3 drives from the input. A rise in the input voltage turns M3 on harder, raises G, and makes M1 sink more current from the input. This shunt negative feedback lowers the input resistance far below the simple mirror's $1/g_{m1}$. Assume all transistors operate in saturation at low frequency, write $g_{ds} = 1/r_{ds}$ for each output conductance, and neglect the body effect as specified. Because M2's gate draws zero low-frequency small-signal current and has no feedback path back to node G or the input, M2 does not affect $R_{in}$. Write KCL at G and at the input node and solve.

### Step 1 — Current through M3

Let $v_{in}$ be the input-node voltage and $v_g$ the voltage of node G. M3 is a p-channel device with its gate at the fixed voltage $V_{GG3}$ (ac ground), its source at $v_{in}$, and its drain at $v_g$. With $v_{sg3} = v_{in} - 0 = v_{in}$, $v_{sd3} = v_{in} - v_g$, and no body effect ($g_{mb3} = 0$), its small-signal source-to-drain current is

$$
i_3 = g_{m3}v_{in} + g_{ds3}(v_{in}-v_g).
$$

### Step 2 — Gate node G

The gates of M1 and M2 draw no current, so $i_3$ can leave G only through the current sink's output resistance $r_{ds4}$ ($g_{ds4} = 1/r_{ds4}$):

$$
i_3 = g_{ds4}v_g
\quad\Rightarrow\quad
A_{v3} = \frac{v_g}{v_{in}} = \frac{g_{m3}+g_{ds3}}{g_{ds3}+g_{ds4}} \approx g_{m3}(r_{ds3}\parallel r_{ds4}),
$$

a large common-gate voltage gain from the input node to the gate of M1 (using $g_{m3} \gg g_{ds3}$).

### Step 3 — Input node

Since $I_1$ is ideal (open circuit in the small-signal model), the input current leaves through M1 ($g_{m1}v_g + g_{ds1}v_{in}$) and through M3 ($i_3 = g_{ds4}v_g$):

$$
i_{in} = g_{ds1}v_{in} + (g_{m1}+g_{ds4})v_g.
$$

Substituting $v_g = A_{v3}v_{in}$:

$$
R_{in} = \frac{v_{in}}{i_{in}} = \frac{1}{g_{ds1}+\dfrac{(g_{m1}+g_{ds4})(g_{m3}+g_{ds3})}{g_{ds3}+g_{ds4}}}
= r_{ds1}\parallel \frac{r_{ds3}+r_{ds4}}{(1+g_{m1}r_{ds4})(1+g_{m3}r_{ds3})}
\approx \frac{g_{ds3}+g_{ds4}}{g_{m1}g_{m3}} = \frac{1}{g_{m1}g_{m3}(r_{ds3}\parallel r_{ds4})},
$$

where the approximation uses $g_{m1}, g_{m3} \gg g_{ds1}, g_{ds3}, g_{ds4}$.

### Step 4 — Feedback interpretation and limiting cases

Compared with a simple diode-connected mirror (where $v_g = v_{in}$ and $R_{in} \approx 1/g_{m1}$), the common-gate feedback stage M3 amplifies the input voltage to M1's gate by $A_{v3} = v_g/v_{in} \approx g_{m3}(r_{ds3}\parallel r_{ds4})$, multiplying M1's effective transconductance by $A_{v3}$ and lowering $R_{in}$ by this factor (typically one to two orders of magnitude).

Equivalently, breaking the shunt feedback loop at M1's gate with $i_{in} = 0$ gives an open-loop input resistance $R_{in,\text{open}} = r_{ds1}\parallel R_{s3}$, where $R_{s3} = v_{in}/i_3 = (r_{ds3}+r_{ds4})/(1+g_{m3}r_{ds3}) = r_{ds4}/A_{v3}$ is the resistance looking into M3's source, and an open-circuit loop gain (return ratio) $T = g_{m1}(r_{ds1}\parallel R_{s3})A_{v3} \approx g_{m1}r_{ds4}$ (when $r_{ds1} \gg R_{s3}$). Shorting the input forces $v_{in}=0$ and $v_g=0$ ($T_{sc}=0$), so Blackman's theorem yields the same result: $R_{in} = R_{in,\text{open}}/(1+T) \approx R_{s3}/(g_{m1}r_{ds4}) = 1/(g_{m1}A_{v3}) \approx 1/[g_{m1}g_{m3}(r_{ds3}\parallel r_{ds4})]$.

Both output resistances at G matter: neither $r_{ds3}$ nor $r_{ds4}$ is negligible in general. For an ideal current sink ($r_{ds4}\to\infty$, $g_{ds4}\to 0$), the result becomes $R_{in} = 1/(g_{m1}+g_{ds1}+g_{m1}g_{m3}r_{ds3}) \approx 1/(g_{m1}g_{m3}r_{ds3})$.
