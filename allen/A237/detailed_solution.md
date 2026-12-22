# Detailed solution - A237

The output resistance can be cut far below $r_{ds}$ by negative feedback that samples the output voltage. With one transistor, the strongest choice is a common-gate device that senses $v_{out}$ at its source and returns a current to the input X of the second inverter, so that the loop gain contains the gain of the second inverter. Compute the unmodified value first, then the test-source current of the modified circuit.

### Step 1 — Unmodified output resistance

In Class AB both M3 and M4 are saturated. With the input at ac ground, X is fixed, so $v_{gs3}=v_{gs4}=0$ and the output sees only the two output resistances:

$$
R_{out}=r_{ds3}\parallel r_{ds4}=\frac{r_{ds}}{2}.
$$

### Step 2 — Adding the common-gate feedback transistor

Connect an n-channel M5 with its source at $v_{out}$, its gate at a battery $V_B$ (ac ground) and its drain at X. An ideal current source $I_B$ from $V_{DD}$ into X supplies M5's bias current, and the battery sets the dc output level, $V_{OUT}=V_B-V_{GS5}$. (Body effect is neglected here because the problem specifies only identical $g_m$ and $r_{ds}$ for all transistors; equivalently, M5's bulk is tied to its source, e.g. using a PMOS in its own n-well.)

<!-- diagram: diagram-01.cir -->

Check the loop polarity and retain M5's finite output resistance $r_{ds5}=r_{ds}$, which bridges X and $v_{out}$. With M5's gate at ac ground ($v_{gs5}=-v_{out}$) and $v_{ds5}=v_X-v_{out}$, its small-signal drain current (flowing from X into M5's drain) is

$$
i_{d5}=-g_mv_{out}+\frac{v_X-v_{out}}{r_{ds}}.
$$

With the input at ac ground ($v_{in}=0$) and $I_B$ fixed, KCL at node X gives

$$
\frac{2v_X}{r_{ds}}+i_{d5}=0
\quad\Rightarrow\quad
\frac{3v_X}{r_{ds}}=\left(g_m+\frac{1}{r_{ds}}\right)v_{out}
\quad\Rightarrow\quad
v_X=\frac{g_mr_{ds}+1}{3}\,v_{out}.
$$

Because $r_{ds5}$ loads X in parallel with $r_{ds1}\parallel r_{ds2}=r_{ds}/2$, node X sees a total resistance of $r_{ds1}\parallel r_{ds2}\parallel r_{ds5}=r_{ds}/3$ rather than $r_{ds}/2$. A rise in $v_{out}$ raises $v_X$, and the second inverter (with both devices active and total transconductance $2g_m$) then draws $2g_mv_X$ out of the output, pulling it back down. The feedback is negative.

### Step 3 — Output resistance with feedback

Apply a test voltage $v_x$ at the output ($v_{out}=v_x$, input at ac ground) and add the currents it must supply:

- through $r_{ds3}\parallel r_{ds4}$: $\dfrac{2v_x}{r_{ds}}$;
- into M5's source: $-i_{d5}=\dfrac{2v_X}{r_{ds}}=\dfrac{2}{3}\left(g_m+\dfrac{1}{r_{ds}}\right)v_x$ (the exact common-gate input conductance $(1+g_mr_{ds5})/(r_{ds5}+R_D)$ with drain load $R_D=r_{ds1}\parallel r_{ds2}=r_{ds}/2$);
- into the second inverter's transconductance: $2g_mv_X=\dfrac{2}{3}(g_m^2r_{ds}+g_m)v_x$.

Summing these three contributions gives

$$
i_x=v_x\left(\frac{2}{3}g_m^2r_{ds}+\frac{4}{3}g_m+\frac{8}{3r_{ds}}\right)
\quad\Rightarrow\quad
R_{out}=\frac{3}{2g_m^2r_{ds}+4g_m+8/r_{ds}}=\frac{3r_{ds}}{2(g_m^2r_{ds}^2+2g_mr_{ds}+4)}\approx\frac{3}{2g_m^2r_{ds}}=\frac{1.5}{g_m^2r_{ds}}
$$

for $g_mr_{ds}\gg 1$. Retaining $r_{ds5}$ is essential here because the drain load $R_D=r_{ds}/2$ is comparable to $r_{ds5}=r_{ds}$: neglecting $r_{ds5}$ would drop the factor of $1.5$ and underestimate $R_{out}$ as $1/(g_m^2r_{ds})$. (If M5 is a grounded-bulk NMOS with body effect $g_{mbs}$ included, M5's effective transconductance becomes $g_m+g_{mbs}$ and $R_{out}\approx 1.5/[g_m(g_m+g_{mbs})r_{ds}]$.)

This is about $\frac{2}{3}g_mr_{ds}$ times smaller than $1/g_m$, and about $(g_mr_{ds})^2/3$ times smaller than the unmodified $r_{ds}/2$. As a numerical check, for $g_m=1\ \text{mS}$ and $r_{ds}=100\ \text{k}\Omega$ ($g_mr_{ds}=100$), the exact expression gives $R_{out}=14.70\ \Omega$, close to $1.5/(g_m^2r_{ds})=15.0\ \Omega$. The same feedback also acts on the signal: with $v_{in}$ applied and no external load, KCL gives $A_v = v_{out}/v_{in} = \dfrac{g_mr_{ds}(2g_mr_{ds}-1)}{g_m^2r_{ds}^2+2g_mr_{ds}+4}\approx +2$ (node X swings only by $v_X\approx -v_{in}$, so the current through $r_{ds5}$ is negligible compared to $g_mv_{out}$ and M5 still forces $g_mv_{out}$ to balance the first inverter's $2g_mv_{in}$).

### Step 4 — Other one-transistor options

Simpler connections also work but give larger values:

- **Source-follower buffer**: M5 with its gate at the second inverter's output, an ideal current-source load, and the new output at its source. $R_{out}\approx1/(g_m+g_{mbs})\approx1/g_m$, and the voltage gain is preserved.
- **Resistive shunt feedback**: M5 biased in nonsaturation by a battery on its gate and connected between $v_{out}$ and X as a resistor. With feedback factor near 1, $R_{out}\approx1/(2g_m)$.

The common-gate feedback of Step 2 gives the smallest output resistance, $R_{out}\approx 1.5/(g_m^2r_{ds})$.
