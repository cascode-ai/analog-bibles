# Detailed solution - A313

The stage has two signal nodes: node X (drain of M1, source of M2, gate of M4) and the output $v_{out}$. M1 converts $v_{in}$ into a current at X; M4 is a common-source device loaded by the diode-connected p-channel M3; and M2, an n-channel source follower from the output back to X, closes a negative-feedback loop. Draw the low-frequency small-signal equivalent circuit, write KCL at the two signal nodes, and eliminate $v_x$. Bulk effects are neglected ($g_{mb2} = 0$) and all devices are saturated.

### Step 1 — Small-signal model

All dc supply rails ($V_{DD}$ and $V_{SS}$) are ac ground, and we write $g_{dsi} = 1/r_{dsi}$ for each device's output conductance. At low frequency, all gate currents are zero and the small-signal elements are:

- M1 (n-channel, gate at $v_{in}$, drain at X, source at $V_{SS}$): $v_{gs1} = v_{in}$, dependent current source $g_{m1}v_{in}$ from X to ac ground, with $r_{ds1} = 1/g_{ds1}$ from X to ac ground;
- M2 (n-channel follower, drain at $V_{DD}$, gate at $v_{out}$, source at X): $v_{gs2} = v_{out} - v_x$, dependent current source $g_{m2}(v_{out}-v_x)$ directed from ac ground into X, with $r_{ds2} = 1/g_{ds2}$ from X to ac ground;
- M3 (diode-connected p-channel, source at $V_{DD}$, gate and drain at $v_{out}$): $v_{sg3} = -v_{out}$, so current $g_{m3}v_{out}$ flows from $v_{out}$ to ac ground in parallel with $r_{ds3} = 1/g_{ds3}$ (equivalent conductance $g_{m3}+g_{ds3}$ from $v_{out}$ to ac ground);
- M4 (n-channel, gate at X, drain at $v_{out}$, source at $V_{SS}$): $v_{gs4} = v_x$, dependent current source $g_{m4}v_x$ from $v_{out}$ to ac ground, with $r_{ds4} = 1/g_{ds4}$ from $v_{out}$ to ac ground.

![Low-frequency small-signal equivalent circuit of the MOS output stage (all devices saturated, bulk effects neglected)](/q/A313/solution-01.svg)

### Step 2 — Node equations

KCL at node X (current arriving through M2's transconductance equals the current leaving through M1 and the two output conductances $g_{ds1}, g_{ds2}$):

$$
g_{m2}(v_{out}-v_x)=g_{m1}v_{in}+(g_{ds1}+g_{ds2})v_x
\;\Rightarrow\;
v_x(g_{m2}+g_{ds1}+g_{ds2})=g_{m2}v_{out}-g_{m1}v_{in} .
$$

KCL at the output node $v_{out}$ (sum of currents leaving through M3 and M4 equals zero):

$$
(g_{m3}+g_{ds3}+g_{ds4})v_{out}+g_{m4}v_x=0
\;\Rightarrow\;
v_x=-\frac{g_{m3}+g_{ds3}+g_{ds4}}{g_{m4}}\,v_{out} .
$$

### Step 3 — Voltage gain

Substituting $v_x$ from the output equation into the node-X equation:

$$
-\frac{(g_{m2}+g_{ds1}+g_{ds2})(g_{m3}+g_{ds3}+g_{ds4})}{g_{m4}}\,v_{out}=g_{m2}v_{out}-g_{m1}v_{in} .
$$

Multiplying through by $g_{m4}$ and solving for $v_{out}/v_{in}$:

$$
\frac{v_{out}}{v_{in}}=\frac{g_{m1}g_{m4}}{g_{m2}g_{m4}+(g_{m2}+g_{ds1}+g_{ds2})(g_{m3}+g_{ds3}+g_{ds4})}\approx\frac{g_{m1}g_{m4}}{g_{m2}(g_{m3}+g_{m4})} ,
$$

where the approximation holds when $g_{m2}\gg g_{ds1}+g_{ds2}$ and $g_{m3}\gg g_{ds3}+g_{ds4}$. The gain is positive (non-inverting). If $g_{m3}=g_{m4}$, it simplifies to $\approx g_{m1}/(2g_{m2})$.

### Step 4 — Interpretation

A rise in $v_{in}$ increases M1's drain current and pulls X down; M4 then conducts less and the diode-connected M3 lets $v_{out}$ rise. M2 feeds $v_{out}$ back to X as a source follower, opposing the initial drop at X; this negative feedback sets the low, transconductance-ratio gain and lowers the stage's output resistance (to $R_{out} \approx 1/(g_{m3}+g_{m4})$).
