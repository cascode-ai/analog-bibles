# Detailed solution - G426

Compute the return ratio of the controlled source $g_{m1}v_{in}$ in the DM half circuit: set the independent sources to zero, replace the controlled source by an independent test current $i_t$, find the controlling voltage $v_{in}$ (and hence the returned controlled current $g_{m1}v_{in}$) returned by the circuit, and take the negative ratio $-g_{m1}v_{in}/i_t$. At low frequency the output node is set by $R_{odh}$, and the input node by a purely capacitive divider whose ratio does not depend on frequency.

### Step 1 — DM half circuit during $\phi_1$

With $\phi_1$ high (and the non-overlapping $\phi_2$ switches open, disconnecting $V_{BB}$ and $\textit{BiasE}$), each $C_2$ connects an op-amp input to the opposite-polarity output in [Fig. 1] ($-$ input to $+$ output $V_{o1}$, and $+$ input to $-$ output $V_{o2}$), so the DM half circuit is inverting (negative feedback). Its elements are: the signal source (zeroed for the return-ratio calculation, hence DM ground) through $C_1$ to the op-amp input node; $C_2$ from the input node to the output; $C_{ia}$ from the input node to DM ground; and at the output, the controlled current source $g_{m1}v_{in}$ (directed out of the output node to ground, giving the inverting gain) in parallel with $R_{odh}$ and $C_L$. The op-amp low-frequency DM gain magnitude is $a_{dm0}=g_{m1}R_{odh}=1280$, so

$$
R_{odh}=\frac{a_{dm0}}{g_{m1}}=\frac{1280}{30\ \mathrm{mA/V}}\approx 42.7\ \mathrm{k\Omega}\quad(42.67\ \mathrm{k\Omega}).
$$

### Step 2 — Break the loop at the controlled source

Replace the controlled current source $g_{m1}v_{in}$ by an independent test current $i_t$ with the same reference direction (flowing out of the output node to ground). At low frequency ($\omega \ll 1/[R_{odh}(C_L + C_2 \parallel (C_1 + C_{ia}))]$), the capacitive branches ($C_L$ and the $C_2$ feedback path) draw negligible current compared with $R_{odh}$, so

$$
v_o=-i_tR_{odh}.
$$

### Step 3 — Return path to the input node

The op-amp input node has no resistive path to ground, so for any nonzero frequency its voltage is set by the purely capacitive divider between $C_2$ (to $v_o$) and $C_1+C_{ia}$ (to ground):

$$
v_{in}=\frac{C_2}{C_2+C_1+C_{ia}}\,v_o=\frac{4\ \mathrm{pF}}{4\ \mathrm{pF}+4\ \mathrm{pF}+2.58\ \mathrm{pF}}\,v_o=\frac{4}{10.58}\,v_o\approx 0.378\,v_o .
$$

$C_L$ is in parallel with the output node and does not affect this divider ratio (nor does it load $R_{odh}$ at low frequency).

### Step 4 — Return ratio

The controlled source would return a current $i_r=g_{m1}v_{in}$ in the same reference direction as $i_t$; by definition, the return ratio is the negative of the returned signal over the test signal:

$$
\mathcal R_{dm0}=-\frac{g_{m1}v_{in}}{i_t}
=g_{m1}R_{odh}\frac{C_2}{C_2+C_1+C_{ia}}
=a_{dm0}\frac{C_2}{C_1+C_2+C_{ia}}
=1280\times\frac{4}{10.58}\approx 484 .
$$

(Evaluating with the unrounded feedback factor gives $483.93 \approx 484$.) This equals the op-amp low-frequency DM gain magnitude times the capacitive feedback factor $f = C_2/(C_1+C_2+C_{ia}) \approx 0.378$; including $C_{ia}$ lowers $f$ from $0.5$ to $0.378$ (and reduces $\mathcal R_{dm0}$ from $640$ to $484$).
