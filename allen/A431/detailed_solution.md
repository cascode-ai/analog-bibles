# Detailed solution - A431

First choose the binary-weighted input resistors so that the ideal inverting summer weights the bits as $1/2$, $1/4$, $1/8$, and $1/16$. Then reapply KCL with the inverting input held at $V_{OS}$: because open switches leave their resistors floating, the offset is amplified by a code-dependent noise gain that increases with the digital code and peaks at full scale (code 1111). Comparing that worst-case output error against $\pm 0.5\ \mathrm{LSB}$ yields the normalized offset limit.

### Step 1 — Ideal resistor design

With an ideal op amp ($V_{OS} = 0$) in negative feedback through $R_0$, the noninverting input is grounded ($v_+ = 0$), so virtual short sets $v_- = 0$ and zero current enters the op-amp input terminals. For each branch $i \in \{0, 1, 2, 3\}$:

- when $b_i = 1$, switch $b_i$ connects $R_{i+1}$ to $V_{REF}$, injecting current $V_{REF}/R_{i+1}$ into the summing node;
- when $b_i = 0$, switch $b_i$ is open, so the branch carries zero current.

Applying KCL at the inverting input node ($v_- = 0$):

$$
\sum_{i=0}^{3}\frac{b_i V_{REF}}{R_{i+1}} = \frac{0 - v_{out}}{R_0}
\quad\Rightarrow\quad
v_{out} = -R_0 V_{REF}\sum_{i=0}^{3}\frac{b_i}{R_{i+1}} .
$$

Matching this to the desired 4-bit ideal DAC transfer function $v_{out} = -(b_0/2 + b_1/4 + b_2/8 + b_3/16)V_{REF}$ requires $R_0/R_{i+1} = 1/2^{i+1}$ for $i = 0, 1, 2, 3$:

$$
R_1 = 2R_0,\qquad R_2 = 4R_0,\qquad R_3 = 8R_0,\qquad R_4 = 16R_0 .
$$

With this design, the ideal output is $v_{out,\mathrm{ideal}} = -D\,V_{REF}$, where

$$
D = \sum_{i=0}^{3}\frac{b_i}{2^{i+1}} = \frac{k}{16}, \qquad k = 8b_0 + 4b_1 + 2b_2 + b_3 \in \{0, 1, \dots, 15\} .
$$

The step size between adjacent codes is $1\ \mathrm{LSB} = |V_{REF}|/2^4 = |V_{REF}|/16$, so half an LSB is $0.5\ \mathrm{LSB} = |V_{REF}|/32$.

### Step 2 — Output voltage and error with $V_{OS}$

With $V_{OS}$ connected in series with the noninverting input as shown in [Fig. 1], $v_+ = V_{OS}$. Because the op amp is otherwise ideal and remains in negative feedback through $R_0$ for all codes (including code 0000), virtual short forces $v_- = V_{OS}$.

- Each closed switch ($b_i = 1$) connects the left terminal of $R_{i+1}$ to $V_{REF}$, so it drives current $(V_{REF} - V_{OS})/R_{i+1}$ into the inverting node.
- Each open switch ($b_i = 0$) leaves the left terminal of $R_{i+1}$ open-circuited, so zero current flows in that resistor (its left end simply sits at $V_{OS}$).

All branch currents sum and flow through $R_0$. Writing KCL at the inverting input ($v_- = V_{OS}$):

$$
\frac{V_{OS} - v_{out}}{R_0} = (V_{REF} - V_{OS})\sum_{i=0}^{3}\frac{b_i}{R_{i+1}} .
$$

Multiplying both sides by $R_0$ and substituting $R_0\sum_{i=0}^{3} b_i/R_{i+1} = D$:

$$
V_{OS} - v_{out} = D(V_{REF} - V_{OS})
\quad\Rightarrow\quad
v_{out} = -D\,V_{REF} + (1 + D)\,V_{OS} .
$$

The output error relative to the ideal DAC output $v_{out,\mathrm{ideal}} = -D\,V_{REF}$ is therefore

$$
\Delta v_{out} = v_{out} - v_{out,\mathrm{ideal}} = (1 + D)\,V_{OS} = V_{OS} + D\,V_{OS} .
$$

Equivalently, $V_{OS}$ is amplified by the code-dependent noninverting noise gain $1 + R_0\sum_{i=0}^{3} b_i/R_{i+1} = 1 + D$, which grows monotonically from $1$ at code 0000 ($D = 0$) to $1 + 15/16 = 31/16$ at full-scale code 1111 ($D = 15/16$). Because $\Delta v_{out} = V_{OS} + D\,V_{OS}$ contains both a constant offset term ($V_{OS}$) and a linear gain-error term ($D\,V_{OS}$) of the same sign, the magnitude of the absolute output error increases monotonically with code.

### Step 3 — Normalized $V_{OS}$ causing an error

Since $1 + D > 0$ is maximized at code 1111 ($D = 15/16$), the worst-case output error magnitude is

$$
\max_{D}\,|\Delta v_{out}| = \left(1 + \frac{15}{16}\right)|V_{OS}| = \frac{31}{16}|V_{OS}| .
$$

For the output error to remain within $\pm 0.5\ \mathrm{LSB} = \pm |V_{REF}|/32$ across all 16 codes, we require

$$
\frac{31}{16}|V_{OS}| \le \frac{|V_{REF}|}{32}
\quad\Rightarrow\quad
\left|\frac{V_{OS}}{V_{REF}}\right| \le \frac{16}{31 \times 32} = \frac{1}{62} \approx 0.01613 .
$$

Conversely, an output error strictly larger than $\pm 0.5\ \mathrm{LSB}$ occurs whenever

$$
\left|\frac{V_{OS}}{V_{REF}}\right| > \frac{1}{62} \approx 0.0161
$$

(i.e. $|V_{OS}| > V_{REF}/62 \approx 0.0161\,V_{REF}$ for $V_{REF} > 0$). Sanity check: if the noise gain were ignored (taking $|\Delta v_{out}| = |V_{OS}|$), the limit would appear to be $|V_{OS}/V_{REF}| = 1/32 = 0.03125$; the worst-case noise gain of $31/16 = 1.9375$ reduces the tolerable input offset voltage by nearly a factor of two.
