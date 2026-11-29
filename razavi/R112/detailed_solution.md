# Detailed solution - R112

Approach. Write KCL at the output node of the small-signal circuit and solve for $v_{out}/v_{in}$, then check the result by superposition: $M_1$ is a common-source (CS) stage and $M_2$ a source follower, both driven by $v_{in}$.

### Step 1 — Small-signal model

The output is unloaded, $V_{DD}$ is an ac ground, and $\gamma = 0$ removes the $g_{mb}$ sources. $M_1$ has $v_{gs1} = v_{in}$; $M_2$'s source is the output node, so $v_{gs2} = v_{in} - v_{out}$. Thus $M_1$ is a controlled source $g_{m1}v_{in}$ from out to ground with $r_{O1}$ in parallel, and $M_2$ is a controlled source $g_{m2}(v_{in} - v_{out})$ from ground (its drain) into out, with $r_{O2}$ between ground and out.

<!-- diagram: diagram-01.cir -->

Take $i_{D1}$ as positive from the output to ground and $i_{D2}$ as positive from $V_{DD}$ to the output. The small-signal drain currents are

$$i_{D1} = g_{m1}v_{in} + \frac{v_{out}}{r_{O1}},$$

$$i_{D2} = g_{m2}(v_{in} - v_{out}) + \frac{0-v_{out}}{r_{O2}} = g_{m2}(v_{in} - v_{out}) - \frac{v_{out}}{r_{O2}},$$

where $v_{ds2} = 0 - v_{out}$ gives the $-v_{out}/r_{O2}$ term.

### Step 2 — KCL at the output node

The output is unloaded, so $i_{D2} = i_{D1}$:

$$g_{m2}(v_{in} - v_{out}) - \frac{v_{out}}{r_{O2}} = g_{m1}v_{in} + \frac{v_{out}}{r_{O1}}.$$

Collecting the $v_{in}$ terms on the left and the $v_{out}$ terms on the right:

$$(g_{m2} - g_{m1})\,v_{in} = \left(g_{m2} + \frac{1}{r_{O1}} + \frac{1}{r_{O2}}\right)v_{out},$$

$$A_v = \frac{v_{out}}{v_{in}} = \frac{g_{m2} - g_{m1}}{g_{m2} + \dfrac{1}{r_{O1}} + \dfrac{1}{r_{O2}}}.$$

### Step 3 — Writing the gain in standard forms

The denominator is a sum of conductances, so its reciprocal is $\frac{1}{g_{m2}}\parallel r_{O1}\parallel r_{O2}$:

$$A_v = -(g_{m1} - g_{m2})\left(\frac{1}{g_{m2}}\,\Big\|\,r_{O1}\,\Big\|\,r_{O2}\right).$$

Multiplying the numerator and denominator of the Step 2 result by $r_{O1}r_{O2}$ gives a single fraction:

$$
\begin{aligned}
A_v &= \frac{(g_{m2} - g_{m1})\,r_{O1}r_{O2}}{g_{m2}r_{O1}r_{O2} + r_{O2} + r_{O1}}\\[4pt]
&= -\frac{(g_{m1} - g_{m2})\,r_{O1}r_{O2}}{r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2}}.
\end{aligned}
$$

### Step 4 — Check by superposition: CS stage plus source follower

(a) Only the gate of $M_1$ driven (gate of $M_2$ at ac ground). $M_1$ is a CS stage loaded by $r_{O1}$ and the resistance looking into the source of $M_2$, $\frac{1}{g_{m2}}\parallel r_{O2}$:

$$A_{v,a} = -g_{m1}\left(\frac{1}{g_{m2}}\,\Big\|\,r_{O1}\,\Big\|\,r_{O2}\right).$$

(b) Only the gate of $M_2$ driven (gate of $M_1$ at ac ground, so $M_1$ is just $r_{O1}$). $M_2$ is a source follower with load $R_L = r_{O1}\parallel r_{O2}$ ($r_{O2}$ is in parallel because the drain of $M_2$ is at ac ground):

$$A_{v,b} = \frac{g_{m2}R_L}{1 + g_{m2}R_L} = \frac{g_{m2}}{\dfrac{1}{R_L} + g_{m2}} = \frac{g_{m2}}{g_{m2} + \dfrac{1}{r_{O1}} + \dfrac{1}{r_{O2}}} = g_{m2}\left(\frac{1}{g_{m2}}\,\Big\|\,r_{O1}\,\Big\|\,r_{O2}\right).$$

Sum:

$$A_v = A_{v,a} + A_{v,b} = (-g_{m1} + g_{m2})\left(\frac{1}{g_{m2}}\,\Big\|\,r_{O1}\,\Big\|\,r_{O2}\right),$$

which agrees with Step 3. When $v_{in}$ rises, $M_1$ pulls the output down ($-g_{m1}$) while $M_2$ pulls it up ($+g_{m2}$); both act on the same small output resistance, dominated by $1/g_{m2}$.

### Step 5 — The large-$r_O$ limit

For $r_{O1}, r_{O2} \gg 1/g_{m2}$ the parallel combination is $\approx 1/g_{m2}$, so

$$A_v \approx -\frac{g_{m1} - g_{m2}}{g_{m2}} = 1 - \frac{g_{m1}}{g_{m2}}.$$

The denominator of the exact gain is positive, so the gain is negative for $g_{m1}>g_{m2}$, zero for $g_{m1}=g_{m2}$, and between 0 and 1 for $g_{m1}<g_{m2}$. The unloaded devices carry the same bias current. With the same process parameter and the square-law approximation, $g_{m1}/g_{m2}=\sqrt{(W/L)_1/(W/L)_2}$, so the size ratio sets the gain in the large-$r_O$ limit.

If both transistors have the same zero-body-bias threshold $V_{TH0}$, then $\gamma=0$ gives them the same threshold $V_{TH}$. Saturation of $M_1$ requires $V_{out}\ge V_{in}-V_{TH}$, whereas conduction of $M_2$ requires $V_{out}<V_{in}-V_{TH}$. Under this equal-threshold assumption, a conducting $M_2$ puts $M_1$ in triode. The gain above follows the saturation assumption specified in the problem.

### Result

$$A_v = \frac{v_{out}}{v_{in}} = -(g_{m1} - g_{m2})\left(\frac{1}{g_{m2}}\,\Big\|\,r_{O1}\,\Big\|\,r_{O2}\right) = -\frac{(g_{m1} - g_{m2})\,r_{O1}r_{O2}}{r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2}}.$$

For $r_{O1}, r_{O2} \gg 1/g_{m2}$: $A_v \approx -(g_{m1} - g_{m2})/g_{m2} = 1 - g_{m1}/g_{m2}$.

Common mistake. Treating $M_2$ as a plain diode-connected load, $A_v = -g_{m1}/g_{m2}$ (or $-g_{m1}(\frac{1}{g_{m2}}\parallel r_{O1}\parallel r_{O2})$). $M_2$'s gate is driven by $v_{in}$, which makes it a source follower and adds the $+g_{m2}$ term in the numerator.

Common mistake. Treating $M_2$ as a current-source load that presents only $r_{O2}$ gives $-g_{m1}(r_{O1}\parallel r_{O2})$. The source of $M_2$ is at the output, so its response to $v_{out}$ adds the conductance $g_{m2}$ at that node.

Common mistake. Writing $v_{gs2} = v_{in}$ instead of $v_{in} - v_{out}$. This drops $g_{m2}$ from the denominator and gives a much larger gain.

