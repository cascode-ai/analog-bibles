# Detailed solution - R441

**Approach.** The circuit is a CS stage $M_1$ with a *regulated* (gain-boosted) cascode: $M_3$ senses X and drives the gate of the cascode $M_2$. Model each transistor's thermal noise as a drain-source current $4kT\gamma g_m$, find the short-circuit output current each source produces, and divide by the stage's short-circuit transconductance $G_m$; the uncorrelated powers add.

### Step 1 — The feedback loop and the noise sources

Call the drain of $M_3$ (gate of $M_2$) node G. If X rises, $M_3$ pulls G down, which lowers $V_{GS2}$ and pushes X back. This local feedback holds X almost constant and multiplies the output resistance looking into the drain of $M_2$ by roughly $(1 + A_3)$, where

$$A_3 = g_{m3}(r_{O3}\parallel r_{OP1})$$

is the voltage-gain magnitude of the auxiliary amplifier. The uncorrelated noise currents, each between the drain and source of its transistor, are

$$
\overline{I_{n1}^2} = 4kT\gamma g_{m1},\quad
\overline{I_{n2}^2} = 4kT\gamma g_{m2},\quad
\overline{I_{n3}^2} = 4kT\gamma g_{m3},\quad
\overline{I_{nP1}^2} = 4kT\gamma g_{mP1},\quad
\overline{I_{nP2}^2} = 4kT\gamma g_{mP2},
$$

with $\gamma = 2/3$.

### Step 2 — Small-signal model

With $V_{DD}$ and all bias points at ac ground:

- $M_1$: $g_{m1}v_{in}$, $r_{O1}$ and $I_{n1}$, each from X to ground.
- $M_3$: $g_{m3}v_X$, $r_{O3}$ and $I_{n3}$, each from G to ground; $M_{P1}$ adds $r_{OP1}$ from G to ground and injects $I_{nP1}$ into G.
- $M_2$ (bulk at ground): $g_{m2}(v_G - v_X) - g_{mb2}v_X$ from out to X, $r_{O2}$ between out and X, and $I_{n2}$ from out to X.
- $M_{P2}$: $r_{OP2}$ from out to ground, and $I_{nP2}$ injected into out.

<!-- diagram: diagram-01.cir -->

Every source sees the same output resistance, so with the output shorted to ac ground the input-referred noise of each source is its short-circuit output current divided by $G_m$. KCL at G without noise gives $v_G = -A_3v_X$, so the current of $M_2$ from out to X is $-Kv_X$, where

$$K = g_{m2}(1 + A_3) + g_{mb2} + \frac{1}{r_{O2}} \approx g_{m2}(1 + A_3)$$

is the conductance looking up into the source of $M_2$ with the output grounded.

### Step 3 — Short-circuit transconductance $G_m$ of the stage

With the output shorted, KCL at X (current arriving from $M_2$ = current leaving through $M_1$ and $r_{O1}$):

$$
\begin{aligned}
-Kv_X &= g_{m1}v_{in} + \frac{v_X}{r_{O1}}\\
v_X &= -\frac{g_{m1}v_{in}}{K + 1/r_{O1}} .
\end{aligned}
$$

The short-circuit output current flows down through $M_2$:

$$
\begin{aligned}
i_{out} &= -Kv_X = \frac{K}{K + 1/r_{O1}}\,g_{m1}v_{in}\\
G_m &= \frac{i_{out}}{v_{in}} = g_{m1}\,\frac{Kr_{O1}}{1 + Kr_{O1}} \approx g_{m1},
\end{aligned}
$$

since $Kr_{O1} \approx g_{m2}r_{O1}(1 + A_3) \gg 1$: X is so stiff that essentially all of $M_1$'s signal current reaches the output.

### Step 4 — Noise of $M_1$

$I_{n1}$ is in parallel with $g_{m1}v_{in}$, so it is equivalent to $v_{in} = I_{n1}/g_{m1}$:

$$\overline{V_{n,in}^2}\Big|_{M_1} = \frac{\overline{I_{n1}^2}}{g_{m1}^2} = \frac{4kT\gamma g_{m1}}{g_{m1}^2} = \frac{4kT\gamma}{g_{m1}} .$$

### Step 5 — Noise of the output current source $M_{P2}$

With the output shorted, all of $I_{nP2}$ flows into the short, so

$$\overline{V_{n,in}^2}\Big|_{M_{P2}} = \frac{\overline{I_{nP2}^2}}{G_m^2} \approx \frac{4kT\gamma g_{mP2}}{g_{m1}^2} .$$

It is divided by $g_{m1}^2$, not $g_{mP2}^2$: the input must produce an equal current through $M_1$ to mimic it.

### Step 6 — Noise of the cascode device $M_2$

With the output shorted and $v_{in} = 0$, $I_{n2}$ flows from out to X, and everything arriving at X leaves through $r_{O1}$:

$$
\begin{aligned}
-Kv_X + I_{n2} &= \frac{v_X}{r_{O1}}\\
v_X &= \frac{I_{n2}}{K + 1/r_{O1}} .
\end{aligned}
$$

The short-circuit output current is the current through $M_2$, which equals $v_X/r_{O1}$:

$$i_{out} = \frac{v_X}{r_{O1}} = \frac{I_{n2}}{1 + Kr_{O1}} .$$

Dividing by $G_m = g_{m1}Kr_{O1}/(1 + Kr_{O1})$:

$$
\begin{aligned}
V_{n,in}\Big|_{M_2} &= \frac{I_{n2}}{g_{m1}Kr_{O1}}\\
\overline{V_{n,in}^2}\Big|_{M_2} &= \frac{4kT\gamma g_{m2}}{(g_{m1}Kr_{O1})^2} \approx \frac{4kT\gamma}{g_{m2}\left[g_{m1}r_{O1}(1 + A_3)\right]^2} .
\end{aligned}
$$

Relative to $M_1$'s term this carries the very small factor $g_{m1}/\{g_{m2}[g_{m1}r_{O1}(1 + A_3)]^2\}$: because the local feedback boosts $M_2$'s effective transconductance from $g_{m2}$ to $\approx g_{m2}(1 + A_3)$ (increasing the degeneration factor $g_{m2}r_{O1}$ by $1 + A_3$), most of $M_2$'s noise current circulates internally rather than flowing into $r_{O1}$ and the output.

### Step 7 — Noise of the auxiliary amplifier ($M_3$ and $M_{P1}$)

The noise currents of $M_3$ and $M_{P1}$ both act at node G; being uncorrelated, they combine into a net current $I_{nG}$ injected into G, with $\overline{I_{nG}^2} = 4kT\gamma(g_{m3} + g_{mP1})$. With $R_G = r_{O3}\parallel r_{OP1}$, KCL at G gives

$$
\begin{aligned}
I_{nG} &= g_{m3}v_X + \frac{v_G}{R_G}\\
v_G &= I_{nG}R_G - A_3v_X ,
\end{aligned}
$$

and KCL at X (output shorted, $v_{in} = 0$):

$$
\begin{aligned}
g_{m2}(v_G - v_X) - \left(g_{mb2} + \frac{1}{r_{O2}}\right)v_X &= \frac{v_X}{r_{O1}}\\
g_{m2}I_{nG}R_G &= \left(K + \frac{1}{r_{O1}}\right)v_X\\
v_X &= \frac{g_{m2}R_G\,I_{nG}}{K + 1/r_{O1}} \approx \frac{R_G\,I_{nG}}{1 + A_3} \approx \frac{I_{nG}}{g_{m3}} .
\end{aligned}
$$

The short-circuit output current is again $v_X/r_{O1}$; dividing by $G_m$ as in Step 6:

$$V_{n,in}\Big|_{M_3,M_{P1}} = \frac{g_{m2}R_G\,I_{nG}}{g_{m1}r_{O1}K} \approx \frac{R_G\,I_{nG}}{(1 + A_3)\,g_{m1}r_{O1}} \approx \frac{I_{nG}}{g_{m3}\,g_{m1}r_{O1}}\quad(A_3 \gg 1),$$

so

$$\overline{V_{n,in}^2}\Big|_{M_3,M_{P1}} \approx \frac{4kT\gamma}{(g_{m1}r_{O1})^2}\left(\frac{1}{g_{m3}} + \frac{g_{mP1}}{g_{m3}^2}\right).$$

The loop makes X follow a voltage $\approx I_{nG}/g_{m3}$, but a voltage at X changes the output current only through $r_{O1}$, a factor $g_{m1}r_{O1}$ weaker than the input acting through $g_{m1}$; the contribution is suppressed by $(g_{m1}r_{O1})^2$, typically $10^3$–$10^4$.

### Step 8 — Total input-referred noise

Adding the uncorrelated powers:

$$
\overline{V_{n,in}^2} \approx \frac{4kT\gamma}{g_{m1}} + \frac{4kT\gamma g_{mP2}}{g_{m1}^2}
+ \underbrace{\frac{4kT\gamma}{g_{m2}\left[g_{m1}r_{O1}(1 + A_3)\right]^2}}_{M_2,\ \text{negligible}}
+ \underbrace{\frac{4kT\gamma}{(g_{m1}r_{O1})^2}\left(\frac{1}{g_{m3}} + \frac{g_{mP1}}{g_{m3}^2}\right)}_{M_3,\,M_{P1},\ \text{negligible}} .
$$

Dropping the two suppressed terms (valid unless $g_{m3}$ is extremely small) and inserting $\gamma = 2/3$:

$$\overline{V_{n,in}^2} \approx 4kT\gamma\left(\frac{1}{g_{m1}} + \frac{g_{mP2}}{g_{m1}^2}\right) = \frac{8kT}{3}\left(\frac{1}{g_{m1}} + \frac{g_{mP2}}{g_{m1}^2}\right).$$

The gain boosting leaves the dominant noise that of a plain CS stage with a PMOS current-source load. At high frequencies the capacitance at X would let more cascode and auxiliary-amplifier noise through, but the question asks for the low-frequency value.

### Result

$$\overline{V_{n,in}^2} \approx 4kT\gamma\left(\frac{1}{g_{m1}} + \frac{g_{mP2}}{g_{m1}^2}\right) = \frac{8kT}{3}\left(\frac{1}{g_{m1}} + \frac{g_{mP2}}{g_{m1}^2}\right), \qquad \gamma = \frac23 .$$

$M_1$ and the output current source $M_{P2}$ dominate. The cascode $M_2$ is suppressed by $[g_{m1}r_{O1}(1 + A_3)]^2 g_{m2}/g_{m1}$, and the auxiliary amplifier ($M_3$, $M_{P1}$) by $(g_{m1}r_{O1})^2$, so both are negligible at low frequencies.

**Common mistake.** Using $8kT\gamma$ (or doubling the result) as for a differential pair. This single-ended stage has one input transistor, so the factor is $4kT\gamma$.

**Common mistake.** Referring the load noise as $4kT\gamma/g_{mP2}$. The input reproduces the output-injected current of $M_{P2}$ only through $g_{m1}$, so it refers as $4kT\gamma g_{mP2}/g_{m1}^2$.

**Common mistake.** Counting the noise of $M_3$ and $M_{P1}$ at the input with unity weight because "the auxiliary amplifier is in the signal path". It moves X, which changes the output current only through $1/r_{O1}$, $g_{m1}r_{O1}$ times weaker than the input acting through $g_{m1}$.
