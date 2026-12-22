# Detailed solution - R471

**Approach.** For $I_P \ge I_{SS}$, a large differential step steers all of $I_{SS}$ into one input transistor, fixing the currents at the folding and output nodes so each load capacitor charges or discharges at a constant rate. Writing KCL at both folding nodes and outputs gives each $dV_{out}/dt$, the differential slew rate, and the condition $I_P \ge I_{SS}$ that keeps both cascodes on; we also analyze the cascode-cutoff regime $I_{SS}/2 < I_P < I_{SS}$ when the folding node limits the active input transistor to $I_P$.

### Step 1 — The topology and the equilibrium currents

No figure is given, so take the standard fully differential folded cascode:

- NMOS input pair $M_1$ (gate $V_{in1}$, drain at folding node X) and $M_2$ (gate $V_{in2}$, drain at folding node Y), sharing tail node P biased by tail current $I_{SS}$;
- PMOS current sources $M_3$ (into X) and $M_4$ (into Y), each carrying $I_P$;
- PMOS cascodes $M_5$ (from X down to $V_{out1}$) and $M_6$ (from Y down to $V_{out2}$);
- NMOS cascodes $M_7$, $M_8$ and NMOS current sources $M_9$, $M_{10}$ below the outputs, each sinking $I_P - I_{SS}/2$;
- a load $C_L$ on each output, all other capacitances neglected.

<!-- diagram: diagram-01.cir -->

In equilibrium ($V_{in1} = V_{in2}$) each input device takes $I_{SS}/2$ out of its folding node, so by KCL at X the cascode $M_5$ carries

$$I_{D5} = I_P - \frac{I_{SS}}{2},$$

exactly what $M_9$ sinks; the net current into each $C_L$ is zero. For the circuit to be biased at rest, this quiescent cascode current must be positive, so $I_P > I_{SS}/2$ (i.e. $I_{SS} < 2I_P$).

### Step 2 — The large differential step ($I_P \ge I_{SS}$)

First assume $I_P \ge I_{SS}$ so that folding node X can supply all of $I_{SS}$ to $M_1$ (the case $I_{SS}/2 < I_P < I_{SS}$ is treated in Step 6). For $V_{in1} - V_{in2}$ well beyond $\sqrt2$ times the pair's equilibrium overdrive, $M_1$ takes the entire tail current and $M_2$ turns off:

$$I_{D1} = I_{SS}, \qquad I_{D2} = 0 .$$

All other current sources keep their values ($M_3$, $M_4$: $I_P$; $M_9$, $M_{10}$: $I_P - I_{SS}/2$), and the outputs cannot jump because of $C_L$.

### Step 3 — Side 1 (folding node X, output $V_{out1}$)

**KCL at X.** $I_P$ enters from $M_3$ and $I_{SS}$ leaves through $M_1$, so the cascode carries

$$I_{D5} = I_P - I_{SS},$$

which requires $I_P \ge I_{SS}$ (see Step 6).

**KCL at $V_{out1}$.** With $I_P - I_{SS}/2$ removed by $M_7$/$M_9$, the net current into $C_L$ is

$$I_{C1} = (I_P - I_{SS}) - \left(I_P - \frac{I_{SS}}{2}\right) = -\frac{I_{SS}}{2},$$

so

$$\frac{dV_{out1}}{dt} = \frac{I_{C1}}{C_L} = -\frac{I_{SS}}{2C_L}.$$

### Step 4 — Side 2 (folding node Y, output $V_{out2}$)

With $M_2$ off, all of $I_P$ from $M_4$ flows down through $M_6$: $I_{D6} = I_P$. At $V_{out2}$:

$$I_{C2} = I_P - \left(I_P - \frac{I_{SS}}{2}\right) = +\frac{I_{SS}}{2},$$

$$\frac{dV_{out2}}{dt} = +\frac{I_{SS}}{2C_L}.$$

### Step 5 — Differential and common-mode slew rates

$$
\begin{aligned}
\frac{d(V_{out1} - V_{out2})}{dt} &= -\frac{I_{SS}}{2C_L} - \frac{I_{SS}}{2C_L} = -\frac{I_{SS}}{C_L},\\
\frac{d}{dt}\left(\frac{V_{out1} + V_{out2}}{2}\right) &= \frac12\left(-\frac{I_{SS}}{2C_L} + \frac{I_{SS}}{2C_L}\right) = 0 .
\end{aligned}
$$

So

$$SR_{single\text{-}ended} = \frac{I_{SS}}{2C_L}, \qquad SR_{differential} = \frac{I_{SS}}{C_L}.$$

The outputs slew symmetrically in opposite directions, so the output CM level stays constant and the CMFB loop is not disturbed (a negative step swaps the two sides).

| Quantity during slewing ($I_P \ge I_{SS}$) | Side 1 ($M_1$ on) | Side 2 ($M_2$ off) |
|---|---|---|
| Input-device current | $I_{SS}$ | 0 |
| Cascode current | $I_P - I_{SS}$ | $I_P$ |
| Output-side sink | $I_P - I_{SS}/2$ | $I_P - I_{SS}/2$ |
| Net current into $C_L$ | $-I_{SS}/2$ | $+I_{SS}/2$ |
| Output slope | $-I_{SS}/(2C_L)$ | $+I_{SS}/(2C_L)$ |

The slew rate is set by the tail current, not by $I_P$, which only routes $I_{SS}$ through the folding nodes; each output sees an imbalance of $I_{SS}/2$ because in equilibrium each side already carries half of $I_{SS}$.

### Step 6 — The condition $I_P \ge I_{SS}$, and what happens when $I_{SS}/2 < I_P < I_{SS}$

The derivation in Steps 2–5 requires $I_{D5} = I_P - I_{SS} \ge 0$, i.e. **$I_P \ge I_{SS}$**. (A common design choice is $I_P = I_{SS}$, so each cascode branch carries $I_{SS}/2$ in equilibrium and the condition is just met.)

Now consider **$I_{SS}/2 < I_P < I_{SS}$** (equivalently $I_P < I_{SS} < 2I_P$; if $I_{SS} \ge 2I_P$, the quiescent branch current $I_P - I_{SS}/2$ is not positive and the circuit cannot be biased). Assume the tail current source remains saturated (inputs within the input common-mode range):

**Side 1 (limited side).** Folding node X receives only $I_P$ from $M_3$, and PMOS cascode $M_5$ cannot conduct in reverse (within the normal output swing $V_{out1} \le V_{b2} + |V_{THp}|$, so once $V_X$ drops below $V_{b2} + |V_{THp}|$, $M_5$ cuts off: $I_{D5} = 0$). Hence $M_1$ is capped at

$$I_{D1} = I_P .$$

Nothing else feeds X, so $V_X$ collapses to just above the tail-node voltage $V_P$, pushing $M_1$ into the **triode region** where it carries exactly $I_P$. At $V_{out1}$, $M_5$ supplies nothing while $M_7$/$M_9$ continues to sink $I_P - I_{SS}/2$:

$$I_{C1} = 0 - \left(I_P - \frac{I_{SS}}{2}\right) = -\left(I_P - \frac{I_{SS}}{2}\right), \qquad \frac{dV_{out1}}{dt} = -\frac{I_P - I_{SS}/2}{C_L}.$$

**Tail node and Side 2.** Because the tail current source stays saturated and still sinks $I_{SS}$, KCL at tail node P forces $M_2$ to remain on and carry the remaining tail current:

$$I_{D2} = I_{SS} - I_{D1} = I_{SS} - I_P .$$

Since $I_{SS} < 2I_P$, we have $0 < I_{SS} - I_P < I_{SS}/2$; the tail node settles at $V_P = V_{in2} - V_{THn} - V_{ov}(I_{SS} - I_P)$, keeping the tail device saturated provided $V_{in2} \ge V_{THn} + V_{ov}(I_{SS} - I_P) + V_{DS,sat,\text{tail}}$ (inputs within the input CM range). By KCL at folding node Y, the side-2 cascode carries

$$I_{D6} = I_P - I_{D2} = I_P - (I_{SS} - I_P) = 2I_P - I_{SS} > 0,$$

and at $V_{out2}$:

$$I_{C2} = (2I_P - I_{SS}) - \left(I_P - \frac{I_{SS}}{2}\right) = +\left(I_P - \frac{I_{SS}}{2}\right), \qquad \frac{dV_{out2}}{dt} = +\frac{I_P - I_{SS}/2}{C_L}.$$

**Differential and common-mode slew rates.** Combining both outputs:

$$
\begin{aligned}
\frac{d(V_{out1} - V_{out2})}{dt} &= -\frac{I_P - I_{SS}/2}{C_L} - \frac{I_P - I_{SS}/2}{C_L} = -\frac{2I_P - I_{SS}}{C_L},\\
\frac{d}{dt}\left(\frac{V_{out1} + V_{out2}}{2}\right) &= \frac12\left(-\frac{I_P - I_{SS}/2}{C_L} + \frac{I_P - I_{SS}/2}{C_L}\right) = 0 .
\end{aligned}
$$

So each output slews symmetrically at $(I_P - I_{SS}/2)/C_L$ (*slower* than $I_{SS}/(2C_L)$), the differential slew rate is **$(2I_P - I_{SS})/C_L$**, and the output CM level still stays constant. As a continuity check, setting $I_P = I_{SS}$ recovers $I_{SS}/(2C_L)$ single-ended and $I_{SS}/C_L$ differentially, while $I_{SS} \to 2I_P$ drives the slew rate smoothly to zero.

| Quantity during slewing ($I_{SS}/2 < I_P < I_{SS}$) | Side 1 ($M_1$ in triode) | Side 2 ($M_2$ saturated) |
|---|---|---|
| Input-device current | $I_P$ | $I_{SS} - I_P$ |
| Cascode current | $0$ ($M_5$ off) | $2I_P - I_{SS}$ |
| Output-side sink | $I_P - I_{SS}/2$ | $I_P - I_{SS}/2$ |
| Net current into $C_L$ | $-(I_P - I_{SS}/2)$ | $+(I_P - I_{SS}/2)$ |
| Output slope | $-(I_P - I_{SS}/2)/C_L$ | $+(I_P - I_{SS}/2)/C_L$ |

Because $V_X$ collapses to just above $V_P$ with $M_5$ off, node X must be recharged before the amplifier regains normal operation, causing slow recovery—a practical reason to choose $I_P \ge I_{SS}$.

**Out-of-CM-range (starved-tail) limit.** Only if $V_{in2}$ drops below the input CM range so that a real tail transistor enters the triode region does the tail current fall below $I_{SS}$ and $M_2$ conduct some reduced current $i_w < I_{SS} - I_P$ (giving $I_{D6} = I_P - i_w$ and $SR_{diff} = (I_P - i_w)/C_L$). In the extreme limit where $M_2$ cuts off ($i_w \to 0$, tail current $\to I_P$), $V_{out1}$ still falls at $(I_P - I_{SS}/2)/C_L$ while $V_{out2}$ rises at $I_{SS}/(2C_L)$, so $SR_{diff} \to [(I_P - I_{SS}/2) + I_{SS}/2]/C_L = I_P/C_L$ and the unequal slopes disturb the output CM level ($dV_{out,CM}/dt \to +(I_{SS} - I_P)/(2C_L)$). With an ideal tail source, or with a real tail transistor whose inputs remain within the input CM range, this regime does not occur.

### Result

For a large differential step, with $I_P \ge I_{SS}$, each output slews at

$$SR = \frac{I_{SS}}{2C_L}$$

(one output up, the other down), and the differential output slews at

$$SR_{diff} = \frac{I_{SS}}{C_L},$$

with constant output CM level.

If $I_{SS}/2 < I_P < I_{SS}$ (tail current source saturated, inputs within the input CM range), one cascode device turns off and its folding node collapses to just above $V_P$ (slow recovery), while the other input transistor carries $I_{SS} - I_P$ so the opposite cascode carries $2I_P - I_{SS}$. Both outputs slew symmetrically at

$$SR = \frac{I_P - I_{SS}/2}{C_L}, \qquad SR_{diff} = \frac{2I_P - I_{SS}}{C_L},$$

and the output CM level still stays constant. ($SR_{diff} \to I_P/C_L$ arises only when the input step leaves the input CM range and drives a real tail transistor into the triode region.)

**Common mistake.** Taking the slew rate as $I_P/C_L$ (or $(I_P - I_{SS}/2)/C_L$) for $I_P \ge I_{SS}$. $I_P$ and $I_P - I_{SS}/2$ cancel in the output KCL; only the redirected tail current appears.

**Common mistake.** Writing $I_{SS}/C_L$ for each output. Each output's net current is only $\pm I_{SS}/2$; $I_{SS}/C_L$ is the slew rate of $V_{out1} - V_{out2}$.

**Common mistake.** Assuming the cascode currents stay constant during slewing. They are exactly the currents that change: $I_P - I_{SS}$ on one side and $I_P$ on the other (for $I_P \ge I_{SS}$).

**Common mistake.** Claiming $SR_{diff} = I_P/C_L$ for $I_P < I_{SS}$ by assuming $M_2$ still turns off. While the tail current source remains saturated (inputs within the input CM range), it still sinks $I_{SS}$; with $M_1$ limited to $I_P$, $M_2$ must carry $I_{SS} - I_P$, leaving only $2I_P - I_{SS}$ in $M_6$ and $(I_P - I_{SS}/2)/C_L$ at each output. $I_P/C_L$ occurs only in the out-of-CM-range limit where a real tail transistor drops into the triode region.
