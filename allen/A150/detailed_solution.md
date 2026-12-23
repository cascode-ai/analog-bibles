# Detailed solution - A150

Here M7 and M8 have their gates tied to the dc bias $V_{BP}$, so they act as fixed PMOS current-source loads that contribute only their output conductances; there is no current mirror. The output is taken at the common drain of M2 and M8, and the tail is an ideal current sink $I_{SS}$. Assuming all transistors operate in saturation with matched halves ($g_{m1} = g_{m2}$, $g_{ds1} = g_{ds2}$, and $g_{ds7} = g_{ds8}$), we follow the intuitive differential half-circuit approach: find the small-signal current produced in M2 and the output resistance it sees. M1's signal current flows into M7 and does not reach the output, so only half the transconductance of the pair contributes to the gain.

### Step 1 — Output resistance

For a symmetric differential signal, the common-source node of the matched pair stays at ac ground. At the output node (M2/M8 drains), M8 (gate and source both at ac ground) presents $r_{ds8}$, and M2 presents $r_{ds2}$ to the ac-ground source node:

$$
R_{out} \approx r_{ds2}\,\|\,r_{ds8} = \frac{1}{g_{ds2} + g_{ds8}} .
$$

### Step 2 — Signal current in M2

With M1's gate at $+v_{in}/2$ and M2's gate at $-v_{in}/2$, matched input transistors and matched loads ($g_{ds7} = g_{ds8}$) keep the circuit completely symmetric under open-circuit differential excitation: $v_{d1} = -v_{out}$ and the common-source node sits strictly at ac ground ($v_s = 0$, independent of $g_{mb}$ and the tail resistance). M2 therefore sees $v_{gs2} = -v_{in}/2$, so its transconductance current change is

$$
i_{d2} = -\frac{g_{m2}v_{in}}{2} .
$$

M1's corresponding current change, $+g_{m1}v_{in}/2$, flows into M7, a fixed current source whose drain is not coupled to the output, so it does not reach $v_{out}$.

### Step 3 — Voltage gain

M2 draws $g_{m2}v_{in}/2$ less current from the output node, and the net parallel conductance $g_{ds2} + g_{ds8}$ at the output converts this signal current into an output voltage rise:

$$
\frac{v_{out}}{v_{in}} \approx \frac{0.5\,g_{m2}}{g_{ds2} + g_{ds8}}\quad\text{(noninverting from the + input)}.
$$

For matched halves (M1 = M2, M7 = M8) under open-circuit differential drive, this gain expression is exact. Compared with the diode-load version, the gain is much larger because the load conductance is $g_{ds8}$ rather than $g_{m8}$. Compared with a current-mirror load, it is half as large because without a mirror M1's half of the signal current is wasted in M7.

### Step 4 — Strict single-ended test-source calculation and $G_m R_{out}$ check

If a single-ended test source is applied directly at the output with $v_{in} = 0$ and an ideal $I_{SS}$, the circuit is driven asymmetrically and the common-source node is no longer an ac ground. Any test current entering M2's drain must exit through M1's source and flow up into $r_{ds7}$. Looking into M1's source (gate at ac ground, drain loaded by $r_{ds7}$) gives the degeneration resistance

$$
R_{s1} = \frac{r_{ds1} + r_{ds7}}{1 + (g_{m1} + g_{mb1})r_{ds1}} .
$$

The resistance looking down into M2's drain is therefore

$$
R_{d2} = r_{ds2} + \bigl[1 + (g_{m2} + g_{mb2})r_{ds2}\bigr]R_{s1} = 2r_{ds2} + r_{ds7} ,
$$

which holds exactly for matched M1 = M2 (even with body effect $g_{mb1} = g_{mb2}$), and approximates $r_{ds2}(2 + r_{ds7}/r_{ds1})$ when $g_{m1} = g_{m2}$ and $g_{m1}r_{ds1} \gg 1$. Putting $R_{d2}$ in parallel with $r_{ds8}$ gives the exact single-ended output resistance

$$
R_{out,\text{exact}} = r_{ds8}\,\|\,(2r_{ds2} + r_{ds7}) = \frac{r_{ds8}(2r_{ds2} + r_{ds7})}{2r_{ds2} + r_{ds7} + r_{ds8}} .
$$

For matched loads ($r_{ds7} = r_{ds8}$), $R_{out,\text{exact}} = \dfrac{r_{ds8}(2r_{ds2} + r_{ds8})}{2(r_{ds2} + r_{ds8})} = \dfrac{g_{ds2} + 2g_{ds8}}{2g_{ds8}(g_{ds2} + g_{ds8})}$, which exceeds $r_{ds2}\,\|\,r_{ds8}$ by a factor of $1 + r_{ds8}/(2r_{ds2})$ and lies in $(0.5\,r_{ds8},\,r_{ds8})$.

This larger single-ended $R_{out,\text{exact}}$ does **not** increase the unloaded differential gain. If one computes the gain via the strict Norton decomposition $v_{out}/v_{in} = G_m R_{out,\text{exact}}$, shorting the output ($v_{out} = 0$) likewise breaks symmetry (M1's drain swings across $r_{ds7}$ while $v_{d2} = 0$), which pulls the common-source node down and reduces the short-circuit transconductance by the exact reciprocal factor (for matched M1 = M2):

$$
G_m = \frac{i_{out,\text{sc}}}{v_{in}} = \frac{g_{m2}r_{ds2}}{2r_{ds2} + r_{ds7}} = \frac{g_{m2}g_{ds7}}{g_{ds2} + 2g_{ds7}} .
$$

Multiplying $G_m$ and $R_{out,\text{exact}}$ for matched loads ($r_{ds7} = r_{ds8}$) cancels $2r_{ds2} + r_{ds8}$ identically and recovers the same gain $0.5\,g_{m2}/(g_{ds2} + g_{ds8})$. The intuitive half-circuit pair $R_{out} \approx 1/(g_{ds2} + g_{ds8})$ and $v_{out}/v_{in} \approx 0.5\,g_{m2}/(g_{ds2} + g_{ds8})$ is the expected approximate answer by inspection.
