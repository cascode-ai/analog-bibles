# Detailed solution - R115

**Approach:** $M_1$ is a common-gate (CG) stage (gate at a dc bias, input at its source, output at its drain) loaded by the PMOS cascode $M_2$–$M_3$. Reduce the cascode to a single resistance $R_L$, then write KCL at the output and solve for $v_{out}/v_{in}$.

### Step 1 — Resistance of the cascode load, $R_L$

Call the node between $M_3$ and $M_2$ node $P$. The bias voltages and $V_{DD}$ are ac grounds, and $\gamma = 0$. Apply a test voltage $v_x$ at the output (with $M_1$ removed) and find the current $i_x$ flowing up into the drain of $M_2$ and through $M_3$ to $V_{DD}$.

The source of PMOS $M_3$ is at $V_{DD}$ and its drain is at $P$. The source of PMOS $M_2$ is at $P$ and its drain is at the output. Both gates are at AC ground through their DC bias connections.

<!-- diagram: diagram-01.cir -->

$M_3$ has $v_{gs3} = 0$, so it is just $r_{O3}$ from $P$ to ac ground, and $v_P = i_xr_{O3}$. For $M_2$, $v_{gs2} = 0 - v_P = -v_P$, and its drain-to-source current is $i_x$:

$$i_x = g_{m2}v_{gs2} + \frac{v_{ds2}}{r_{O2}} = -g_{m2}v_P + \frac{v_x - v_P}{r_{O2}}.$$

Substituting $v_P = i_xr_{O3}$ and multiplying by $r_{O2}$:

$$i_xr_{O2} = -g_{m2}r_{O2}r_{O3}\,i_x + v_x - i_xr_{O3},$$

$$R_L=\frac{v_x}{i_x}=r_{O2}+r_{O3}+g_{m2}r_{O2}r_{O3}.$$

When $g_{m2}r_{O2}r_{O3}\gg r_{O2}+r_{O3}$, the cascode resistance is approximately $g_{m2}r_{O2}r_{O3}$.

### Step 2 — Small-signal model of the CG stage

Let $v_{in}$ be the small-signal voltage at the source terminal of $M_1$. Its gate is at AC ground, so $v_{gs1}=-v_{in}$. The controlled current from drain to source is $-g_{m1}v_{in}$, with $r_{O1}$ between drain and source and $R_L$ from the drain to AC ground. An ideal voltage source in a small-signal netlist sets this port voltage. Gain referred to an external source's open-circuit voltage would also depend on its source resistance.

<!-- diagram: diagram-02.cir -->

### Step 3 — KCL at the output node

Current leaves the output through $R_L$ and through $M_1$, whose $r_{O1}$ carries $(v_{out} - v_{in})/r_{O1}$:

$$\frac{v_{out}}{R_L} + \left[-g_{m1}v_{in} + \frac{v_{out} - v_{in}}{r_{O1}}\right] = 0.$$

Separating the $v_{out}$ and $v_{in}$ terms:

$$v_{out}\left(\frac{1}{R_L} + \frac{1}{r_{O1}}\right) = v_{in}\left(g_{m1} + \frac{1}{r_{O1}}\right).$$

Multiplying both sides by $R_Lr_{O1}$:

$$v_{out}\,(r_{O1} + R_L) = v_{in}\,(1 + g_{m1}r_{O1})\,R_L,$$

$$A_v = \frac{v_{out}}{v_{in}} = \frac{(1 + g_{m1}r_{O1})\,R_L}{r_{O1} + R_L}.$$

The factor is $(1 + g_{m1}r_{O1})$, not $g_{m1}r_{O1}$, because raising the source both lowers $v_{gs1}$ and changes $v_{ds1}$, and both reduce the current $M_1$ draws from the output.

### Step 4 — Final expression and approximation

Substituting $R_L$ from Step 1:

$$A_v = \frac{(1 + g_{m1}r_{O1})\,(r_{O2} + r_{O3} + g_{m2}r_{O2}r_{O3})}{r_{O1} + r_{O2} + r_{O3} + g_{m2}r_{O2}r_{O3}}.$$

When $R_L\gg r_{O1}$, the factor $R_L/(r_{O1}+R_L)$ approaches 1, so $A_v\approx 1+g_{m1}r_{O1}$. If $g_{m1}r_{O1}\gg 1$ as well, $A_v\approx g_{m1}r_{O1}$.

Intuition: When $R_L\gg r_{O1}$, $M_1$'s current can hardly change. If $v_{in}$ rises by $\Delta v$, $v_{gs1}$ falls by $\Delta v$; to keep the current constant, $v_{ds1}$ must rise by $g_{m1}r_{O1}\Delta v$, so the drain moves by $(1 + g_{m1}r_{O1})\Delta v$ in the same direction as the input. The stage is non-inverting. Its gain approaches the intrinsic gain of $M_1$ when $g_{m1}r_{O1}\gg 1$ also holds.

### Result

$$A_v = \frac{(1 + g_{m1}r_{O1})\,R_L}{r_{O1} + R_L},\qquad R_L = r_{O2} + r_{O3} + g_{m2}r_{O2}r_{O3},$$

a positive (non-inverting) gain. When $R_L \gg r_{O1}$, $A_v \approx 1 + g_{m1}r_{O1}$.

Replacing the cascode by $r_{O3}$ alone gives $(1+g_{m1}r_{O1})r_{O3}/(r_{O1}+r_{O3})$. This is about half the correct port gain when $R_L\gg r_{O1}$ and $r_{O3}\approx r_{O1}$. The same comparison applies to using $r_{O2}$ alone when $r_{O2}\approx r_{O1}$.

**Common mistake:** A negative gain, or reading $M_1$ as a common-source device. The input drives the *source* of $M_1$: raising it lowers $v_{gs1}$ and the current drawn from the output, so the output rises.

Using $A_v=g_{m1}R_L$ corresponds to taking $r_{O1}\to\infty$. With finite $r_{O1}$ and $R_L\gg r_{O1}$, the gain approaches $1+g_{m1}r_{O1}$.
