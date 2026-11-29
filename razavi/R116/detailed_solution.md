# Detailed solution - R116

**Approach:** $M_2$ is a common-source (CS) stage with the diode-connected PMOS $M_3$ as its drain load and the diode-connected NMOS $M_1$ as its source degeneration. Replace each diode-connected device by its small-signal resistance and solve the degenerated CS stage with finite $r_{O2}$.

### Step 1 — Small-signal model

For either diode-connected MOSFET, apply a test voltage $v_x$ from the source to the tied gate and drain, with the gate and drain at the positive reference terminal. Define $i_x$ as the current entering that terminal. Then $v_{gs}=v_{ds}=v_x$. With $\gamma=0$, the two contributions to $i_x$ are the transconductance current and the current through $r_O$. Use $g_m$ as a positive magnitude for both NMOS and PMOS.

$$
i_x=g_m v_x+\frac{v_x}{r_O}
$$

The resistance seen from the tied gate and drain is the test voltage divided by the test current.

$$
\frac{v_x}{i_x}=\frac{1}{g_m+1/r_O}=\frac{1}{g_m}\parallel r_O
$$

The supply $V_{DD}$ is AC ground. The diode-connected PMOS $M_3$ therefore presents $R_D$ between the output node and AC ground.

$$
R_D=\frac{1}{g_{m3}}\parallel r_{O3}=\frac{r_{O3}}{1+g_{m3}r_{O3}}
$$

Let $S$ be the source of $M_2$. The diode-connected NMOS $M_1$ presents $R_S$ between $S$ and ground.

$$
R_S=\frac{1}{g_{m1}}\parallel r_{O1}=\frac{r_{O1}}{1+g_{m1}r_{O1}}
$$

The controlled source of $M_2$ points from the output node to $S$ and carries $g_{m2}(v_{in}-v_S)$. Its resistor $r_{O2}$ connects the same two nodes.

<!-- diagram: diagram-01.cir -->

By KCL, the downward current through $R_D$, the total downward current through $M_2$, and the downward current through $R_S$ all equal $i$.

### Step 2 — Equations for the current $i$

Source node: $v_S = iR_S$.

Output node: $i$ is supplied through $R_D$, whose top is at ac ground:

$$i = -\frac{v_{out}}{R_D}\quad\Longrightarrow\quad v_{out} = -iR_D.$$

Transistor $M_2$ (controlled source plus the current in $r_{O2}$):

$$i = g_{m2}(v_{in} - v_S) + \frac{v_{out} - v_S}{r_{O2}}.$$

### Step 3 — Solve for the gain

Substituting $v_S = iR_S$ and $v_{out} = -iR_D$:

$$i = g_{m2}v_{in} - g_{m2}R_S\,i + \frac{-iR_D - iR_S}{r_{O2}}.$$

Collecting the $i$ terms and multiplying by $r_{O2}$:

$$i\left(1 + g_{m2}R_S + \frac{R_D + R_S}{r_{O2}}\right) = g_{m2}v_{in},$$

$$i\,(r_{O2} + g_{m2}r_{O2}R_S + R_D + R_S) = g_{m2}r_{O2}\,v_{in},$$

$$i = \frac{g_{m2}r_{O2}}{R_D + r_{O2} + R_S + g_{m2}r_{O2}R_S}\,v_{in}.$$

With $v_{out} = -iR_D$:

$$A_v = \frac{v_{out}}{v_{in}} = -\frac{g_{m2}r_{O2}R_D}{R_D + r_{O2} + R_S + g_{m2}r_{O2}R_S},\qquad R_D = \frac{1}{g_{m3}}\,\Big\|\,r_{O3},\quad R_S = \frac{1}{g_{m1}}\,\Big\|\,r_{O1}.$$

Check: With $R_S = 0$ this becomes $-g_{m2}r_{O2}R_D/(R_D + r_{O2}) = -g_{m2}(r_{O2}\parallel R_D)$, the plain CS gain. ✓

### Step 4 — Fully expanded form (optional)

Insert $R_D = r_{O3}/(1 + g_{m3}r_{O3})$ and $R_S = r_{O1}/(1 + g_{m1}r_{O1})$ and multiply numerator and denominator by $(1 + g_{m3}r_{O3})(1 + g_{m1}r_{O1})$. The numerator becomes

$$-g_{m2}r_{O2}r_{O3}(1 + g_{m1}r_{O1}),$$

and the denominator, term by term,

$$
\begin{aligned}
R_D(\dots) &\to r_{O3}(1 + g_{m1}r_{O1}) = r_{O3} + g_{m1}r_{O1}r_{O3},\\
r_{O2}(\dots) &\to r_{O2}(1 + g_{m3}r_{O3})(1 + g_{m1}r_{O1}) = r_{O2} + g_{m1}r_{O1}r_{O2} + g_{m3}r_{O2}r_{O3} + g_{m1}g_{m3}r_{O1}r_{O2}r_{O3},\\
R_S(1 + g_{m2}r_{O2})(\dots) &\to r_{O1}(1 + g_{m2}r_{O2})(1 + g_{m3}r_{O3}) = r_{O1} + g_{m2}r_{O1}r_{O2} + g_{m3}r_{O1}r_{O3} + g_{m2}g_{m3}r_{O1}r_{O2}r_{O3}.
\end{aligned}
$$

Summing,

$$A_v = -\frac{g_{m2}r_{O2}r_{O3}(1 + g_{m1}r_{O1})}{D},$$

$$D = r_{O1} + r_{O2} + r_{O3} + g_{m1}r_{O1}r_{O2} + g_{m1}r_{O1}r_{O3} + g_{m2}r_{O1}r_{O2} + g_{m3}r_{O1}r_{O3} + g_{m3}r_{O2}r_{O3} + (g_{m1} + g_{m2})g_{m3}r_{O1}r_{O2}r_{O3}.$$

### Step 5 — Large-$r_O$ approximation and intuition

When $R_D+R_S \ll r_{O2}(1+g_{m2}R_S)$, dividing by $r_{O2}$ lets us drop $(R_D+R_S)/r_{O2}$ against $1+g_{m2}R_S$. If $g_{m1}r_{O1}\gg1$ and $g_{m3}r_{O3}\gg1$ also hold, $R_S\approx 1/g_{m1}$ and $R_D\approx 1/g_{m3}$. The gain becomes

$$A_v \approx -\frac{g_{m2}R_D}{1 + g_{m2}R_S} \approx -\frac{g_{m2}/g_{m3}}{1 + g_{m2}/g_{m1}} = -\frac{g_{m1}g_{m2}}{g_{m3}(g_{m1} + g_{m2})}.$$

Intuition: In the large-$r_O$ model, $v_{in}=v_{gs2}+v_S=i/g_{m2}+i/g_{m1}$, so the signal current is $v_{in}/(1/g_{m2} + 1/g_{m1})$, developed across the load $1/g_{m3}$. The degeneration reduces the diode-loaded gain $-g_{m2}/g_{m3}$ by the factor $1 + g_{m2}/g_{m1}$; for $g_{m1} = g_{m2} = g_{m3}$ the gain is only about $-1/2$.

### Result

$$A_v = -\frac{g_{m2}r_{O2}R_D}{R_D + r_{O2} + R_S + g_{m2}r_{O2}R_S},\qquad R_D = \frac{1}{g_{m3}}\,\Big\|\,r_{O3},\quad R_S = \frac{1}{g_{m1}}\,\Big\|\,r_{O1},$$

equivalently $A_v = -g_{m2}r_{O2}r_{O3}(1 + g_{m1}r_{O1})/D$ with $D$ as in Step 4. Under the conditions in Step 5,

$$A_v \approx -\frac{g_{m1}g_{m2}}{g_{m3}(g_{m1} + g_{m2})}.$$

**Common mistake:** Ignoring the degeneration by $M_1$ and writing $A_v \approx -g_{m2}/g_{m3}$. The source of $M_2$ sits on $1/g_{m1}$, comparable to $1/g_{m2}$, which reduces the gain by $1 + g_{m2}/g_{m1}$ (a factor of 2 for equal $g_m$'s).

**Common mistake:** Replacing the diode-connected devices by $r_O$ alone, as if they were current sources. With $v_{gs} = v_{ds}$ each is a low resistance, $\frac{1}{g_m}\parallel r_O$.

**Common mistake:** A positive gain, or taking the output at the source of $M_2$. The output is the drain: a rising $v_{in}$ draws more current through $M_3$, so $v_{out}$ falls.

