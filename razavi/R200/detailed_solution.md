# Detailed solution - R200

**Approach:** The PMOS gates are tied to node N, the midpoint of the resistor string $R_1$–$R_2$ between the outputs. For a differential signal the outputs move equally and oppositely, so N does not move: it is an ac ground. $M_3$ and $M_4$ then act as current sources ($r_{O3}$), and each output sees $R_1$ to ac ground. The half circuit gives the gain; keeping the gate node $N$ in the equations also verifies $v_N=0$.

### Model and conditions

Use the low-frequency saturation model. The drain-to-source current increment is $i_d=g_m v_{gs}+v_{ds}/r_O$, with bulks and supply at ac ground. By symmetry ($M_1 = M_2$, $M_3 = M_4$, and $R_1 = R_2$), exchanging the halves reverses the differential-mode increments. The common source node stays in place under this exchange, so its small-signal voltage is zero and there is no small-signal drop across the tail transistor's output resistance.

### Step 1 — Half circuit and KCL

Call the left output (drains of $M_1$, $M_3$) X, the right output Y, the junction of $R_1$ and $R_2$ (the PMOS gates) N and the common source node of $M_1$, $M_2$ P. Apply $v_{in1} = +v_d/2$, $v_{in2} = -v_d/2$ with $v_d = v_{in1} - v_{in2}$; by symmetry $v_Y = -v_X$ and P is a virtual ground. The gates draw no current, so the currents in $R_1$ and $R_2$ are equal; with $R_1 = R_2$:

$$\frac{v_X - v_N}{R_1} = \frac{v_N - v_Y}{R_1}\quad\Longrightarrow\quad v_N = \frac{v_X + v_Y}{2} = 0 .$$

So $M_3$, with gate (N) and source ($V_{DD}$) at ac ground, presents only $r_{O3}$, and $R_1$, from X to the ac-ground node N, appears in full from X to ground. Node X carries $g_{m1}v_d/2$ drawn by $M_1$, and $r_{O1}$, $r_{O3}$ and $R_1$ to ground:

<!-- diagram: diagram-01.cir -->

KCL at X:

$$g_{m1}\frac{v_d}{2} + \frac{v_X}{r_{O1}} + \frac{v_X}{r_{O3}} + \frac{v_X}{R_1} = 0 \quad\Longrightarrow\quad v_X = -g_{m1}\left(r_{O1}\parallel r_{O3}\parallel R_1\right)\frac{v_d}{2}.$$

With $v_{out} = v_X - v_Y = 2v_X$:

$$A_v = \frac{v_{out}}{v_{in1} - v_{in2}} = -g_{m1}\left(r_{O1}\parallel r_{O3}\parallel R_1\right).$$

### Step 2 — Check with the gate node retained

Keep $v_N$ as an unknown. $M_3$'s drain-to-source current, leaving X, is $g_{m3}v_{gs3} + v_{ds3}/r_{O3}$ with $v_{gs3} = v_N$ and $v_{ds3} = v_X$. With $v_P = 0$:

- KCL at X: $\;g_{m1}\dfrac{v_d}{2} + \dfrac{v_X}{r_{O1}} + g_{m3}v_N + \dfrac{v_X}{r_{O3}} + \dfrac{v_X - v_N}{R_1} = 0$
- KCL at Y: $\;-g_{m1}\dfrac{v_d}{2} + \dfrac{v_Y}{r_{O1}} + g_{m3}v_N + \dfrac{v_Y}{r_{O3}} + \dfrac{v_Y - v_N}{R_1} = 0$
- KCL at N: $\;\dfrac{v_N - v_X}{R_1} + \dfrac{v_N - v_Y}{R_1} = 0 \;\Rightarrow\; v_N = \dfrac{v_X + v_Y}{2}$

Adding the X and Y equations:

$$(v_X + v_Y)\left(\frac{1}{r_{O1}} + \frac{1}{r_{O3}} + \frac{1}{R_1}\right) + 2g_{m3}v_N - \frac{2v_N}{R_1} = 0 ,$$

and with $2v_N = v_X + v_Y$:

$$(v_X + v_Y)\left(\frac{1}{r_{O1}} + \frac{1}{r_{O3}} + g_{m3}\right) = 0\quad\Longrightarrow\quad v_X + v_Y = 0,\quad v_N = 0 .$$

Subtracting the Y equation from the X equation (the $g_{m3}v_N$ terms cancel):

$$
\begin{aligned}
g_{m1}v_d + (v_X - v_Y)\left(\frac{1}{r_{O1}} + \frac{1}{r_{O3}} + \frac{1}{R_1}\right) &= 0\\
\frac{v_X - v_Y}{v_d} &= -\frac{g_{m1}}{\dfrac{1}{r_{O1}} + \dfrac{1}{r_{O3}} + \dfrac{1}{R_1}} ,
\end{aligned}
$$

This matches Step 1. If the output voltages move together, the resistor midpoint follows the output common mode and each PMOS contributes $g_{m3}+1/r_{O3}$ to the common-mode load.

### Step 3 — Resistor path and numerical check

The resistance across the outputs is $R_1+R_2=2R_1$. The differential half circuit contains one half of that total, which is $R_1$.

For illustrative values $g_{m1}=1\ \mathrm{mS}$, $r_{O1}=r_{O3}=50\ \mathrm{k}\Omega$ and $R_1=10\ \mathrm{k}\Omega$, substitute into the conductance form from Step 2. The denominator is $(0.020+0.020+0.100)\ \mathrm{mS}=0.140\ \mathrm{mS}$, giving $A_v\approx-7.14\ \mathrm{V/V}$.

### Result

$$A_v = \frac{V_{out}}{V_{in1} - V_{in2}} = -g_{m1}\left(r_{O1}\parallel r_{O3}\parallel R_1\right).$$

The gates of $M_3$, $M_4$ connect to the midpoint of $R_1$–$R_2$, which does not move for differential signals (ac ground). Hence $M_3$, $M_4$ act as current sources ($r_{O3}$), and each output sees $R_1$ to ac ground.

**Common mistake:** Treating $M_3$/$M_4$ as diode-connected and putting $1/g_{m3}$ into the differential load. Their gates are at N, which is fixed for differential signals, so $g_{m3}$ matters only for the common mode.

**Common mistake:** Using $R_1/2$ per side, by analogy with a single resistor between the outputs. Here $R_1$ runs from the output to the virtual-ground node N, so the full $R_1$ loads each side.

**Common mistake:** Placing $R_1$ in series with the load, or omitting one of the $r_O$'s. $r_{O1}$, $r_{O3}$ and $R_1$ all connect X to ac ground, in parallel.
