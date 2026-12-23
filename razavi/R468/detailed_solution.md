# Detailed solution - R468

**Approach.** Associate a pole with each node on the differential signal path, $\omega \approx 1/(R_{node}C_{node})$. By symmetry one half-circuit suffices: identify the nodes, find each node's small-signal resistance and effective capacitance (applying Miller multiplication only where a bridging capacitor sees significant gain at the frequency of that pole), note the pole-splitting caveat between X and $V_{out1}$, and rank the three poles.

### Step 1 — The signal path, symmetry, and notation

Call the common gate/drain node of $M_{11}$, $M_7$, and $M_9$ node **A** (the left **mirror node**), and its right-hand twin at $M_{12}$, $M_8$, and $M_{10}$ node **B**. By symmetry, matched transistor pairs satisfy $v_Y = -v_X$, $v_B = -v_A$, and $v_{out2} = -v_{out1}$. The common-source node of $M_1$/$M_2$ is a virtual ac ground for differential signals and therefore introduces no differential pole. Thus the three major differential poles are associated with:
1. nodes **X** and **Y** (first-stage outputs),
2. the output nodes **$V_{out1}$** and **$V_{out2}$**, and
3. the mirror nodes **A** and **B**.

Define the $M_{11}$–$M_7$ (and $M_{12}$–$M_8$) current-mirror gain ratio as

$$K \equiv \frac{g_{m7}}{g_{m11}} = \frac{(W/L)_7}{(W/L)_{11}}$$

(more precisely $g_{m7}\!\left(\frac{1}{g_{m11}}\parallel r_{O11}\parallel r_{O9}\right) \approx g_{m7}/g_{m11}$, with $K = 1$ if $M_7$ and $M_{11}$ are identically sized).

On the left side, for a differential input $v_{in}$ ($v_{G1} = +v_{in}/2$, $v_{G2} = -v_{in}/2$), the PMOS input transistor $M_1$ draws small-signal current $g_{m1}v_{in}/2$ out of X, whose resistance is $R_X = r_{O1}\parallel r_{O3}$. Node X drives $M_5$, pulling $g_{m5}v_X$ out of $V_{out1}$. Meanwhile, node Y ($v_Y = -v_X$) drives $M_9$, whose drain current $g_{m9}v_Y = -g_{m9}v_X$ flows through the diode-connected PMOS $M_{11}$ ($\approx 1/g_{m11}$) at A, producing $v_A \approx -(g_{m9}/g_{m11})v_Y = +(g_{m9}/g_{m11})v_X$. Transistor $M_7$ then draws $g_{m7}v_A \approx K g_{m9}v_X$ out of $V_{out1}$ (in phase with $M_5$), so both pull-down and active pull-up reinforce each other at $V_{out1}$. The low-frequency voltage gain from X to $V_{out1}$ is therefore $-A_2$, where

$$A_2 = (g_{m5} + K g_{m9})(r_{O5}\parallel r_{O7}) = \left(g_{m5} + \frac{g_{m7}}{g_{m11}}g_{m9}\right)(r_{O5}\parallel r_{O7}).$$

In the small-signal half-circuit below, the shunt capacitors labeled $C_X$, $C_A$, and $C_L$ represent the lumped grounded capacitances at nodes X, A, and $V_{out1}$, while the bridging capacitors $C_{GD5}$ and $C_{GD7}$ are shown explicitly (with $C_{GD10}$ on the cross-coupled $X \to B$ path accounted for in the equations below).

<!-- diagram: diagram-01.cir -->

### Step 2 — Pole at X and Y (first-stage outputs)

The gates of $M_5$ and $M_{10}$ draw zero low-frequency current, so node X sees the drains of $M_1$ and $M_3$:

$$R_X = r_{O1}\parallel r_{O3}\quad\text{(large)}.$$

Summing every capacitance connected to X (at low frequency, where Miller's theorem applies to bridging capacitors):

- $M_1$: $C_{DB1}$ and $C_{GD1}$ (gate driven by the input voltage source, an ac ground for pole calculation);
- $M_3$: $C_{DB3}$ and $C_{GD3}$ (gate tied to bias $V_b$, an ac ground);
- $M_5$: $C_{GS5}$ (source grounded) and $C_{GD5}$, which bridges X and $V_{out1}$ across gain $-A_2$, contributing $(1 + A_2)C_{GD5}$ at X;
- $M_{10}$: $C_{GS10}$ (source grounded) and $C_{GD10}$, which bridges X and right mirror node B where $v_B/v_X \approx -g_{m10}/g_{m12}$, contributing $(1 + g_{m10}/g_{m12})C_{GD10}$ at X.

Combining all terms gives the effective low-frequency capacitance at X:

$$C_X \approx C_{GS5} + C_{GS10} + C_{DB1} + C_{GD1} + C_{DB3} + C_{GD3} + (1 + A_2)C_{GD5} + \left(1 + \frac{g_{m10}}{g_{m12}}\right)C_{GD10}.$$

$$\boxed{\omega_X \approx \frac{1}{(r_{O1}\parallel r_{O3})\,C_X}}$$

With $R_X$ large and $C_X$ boosted by the Miller-multiplied $C_{GD5}$ and two gate capacitances, $\omega_X$ is normally a **low-frequency** pole; node Y shares the same differential pole by symmetry.

### Step 3 — Pole at the outputs ($V_{out1}$ and $V_{out2}$)

Output node $V_{out1}$ sees the drains of $M_5$ and $M_7$:

$$R_{out} = r_{O5}\parallel r_{O7}.$$

Its capacitances are the load $C_L$, the drain junctions $C_{DB5}$ and $C_{DB7}$, $C_{GD5}$ (whose Miller factor at the output side is $1 + 1/A_2 \approx 1$), and $C_{GD7}$ (between $V_{out1}$ and low-impedance node A):

$$C_{out} \approx C_L + C_{DB5} + C_{GD5} + C_{DB7} + C_{GD7}.$$

Under the standard node-associated estimate:

$$\boxed{\omega_{out} \approx \frac{1}{(r_{O5}\parallel r_{O7})\,C_{out}}}$$

Although $R_{out}$ is typically somewhat smaller than $R_X$, $C_L$ is usually large, so this node-associated pole is also relatively **low**.

**Pole-splitting refinement.** Because $C_{GD5}$ bridges X and $V_{out1}$ across a large inverting gain $-A_2$, whenever $(1 + A_2)C_{GD5}$ is comparable to or larger than the remaining capacitance at X, Miller's theorem underestimates the second pole. Treating the fast mirror node A as instantaneous, the exact two-pole characteristic polynomial of nodes X and $V_{out1}$ gives:
- Dominant pole (via open-circuit time constants): $\omega_{p1} \approx \dfrac{1}{R_X C_X + R_{out}(C_{out} + K C_{GD7})}$, where the extra $K C_{GD7}$ term comes from the low-frequency $C_{GD7}$ coupling $g_{m7} R_A R_{out} C_{GD7} = K R_{out} C_{GD7}$ (negligible when $C_L \gg C_{GD7}$).
- Non-dominant (second) pole: $\omega_{p2} \approx \dfrac{R_X C_X + R_{out}C_{out}}{R_X R_{out}[C_{X0}C_{out0} + C_{GD5}(C_{X0} + C_{out0})]}$, where $C_{X0} = C_{GS5} + C_{GS10} + C_{DB1} + C_{GD1} + C_{DB3} + C_{GD3} + C_{GD10}$ and $C_{out0} = C_L + C_{DB5} + C_{DB7} + C_{GD7}$. This reduces to $1/(R_{out}C_{out0})$ when $C_{GD5} \to 0$, and rises toward $\dfrac{(g_{m5} + K g_{m9})C_{GD5}}{C_{X0}C_{out0} + C_{GD5}(C_{X0} + C_{out0})}$ when $R_X A_2 C_{GD5}$ dominates.

Even with parasitic pole splitting from $C_{GD5}$, $C_{GD5}$ is much too small relative to $C_L$ to push $\omega_{p2}$ above the unity-gain frequency $\omega_u \approx A_1 A_2 \omega_{p1}$, so explicit frequency compensation is still required.

### Step 4 — Pole at the mirror nodes (gates of $M_{11}/M_7$ and $M_{12}/M_8$)

Node A is the common gate and drain of the diode-connected PMOS $M_{11}$, in parallel with the drains of $M_{11}$ and $M_9$:

$$R_A = \frac{1}{g_{m11}}\parallel r_{O11}\parallel r_{O9} \approx \frac{1}{g_{m11}}\quad\text{(small)}.$$

Every capacitance connected to node A is:
- $M_{11}$ (source at $V_{DD}$, diode-connected): $C_{GS11}$ and $C_{DB11}$ (note that $C_{GD11}$ is shorted between gate and drain at node A and contributes zero);
- $M_7$ (source at $V_{DD}$): $C_{GS7}$ and $C_{GD7}$ (between A and $V_{out1}$);
- $M_9$ (source at ground): $C_{DB9}$ and $C_{GD9}$ (between A and Y).

Because $R_A \approx 1/g_{m11}$ is much smaller than $R_X$ and $R_{out}$, the mirror pole $\omega_m$ lies at a **high frequency** well above both $\omega_X$ and $\omega_{out}$. At frequencies near $\omega_m$, nodes Y and $V_{out1}$ are already bypassed to ac ground by $C_X$ and $C_L$ ($|v_Y/v_A| \ll 1$ and $|v_{out1}/v_A| \ll 1$), so neither $C_{GD9}$ nor $C_{GD7}$ experiences low-frequency Miller multiplication near $\omega_m$; both simply appear in parallel to ac ground:

$$C_A \approx C_{GS11} + C_{GS7} + C_{DB11} + C_{DB9} + C_{GD9} + C_{GD7}.$$

$$\boxed{\omega_m \approx \frac{g_{m11}}{C_A} = \frac{g_{m11}}{C_{GS11} + C_{GS7} + C_{DB11} + C_{DB9} + C_{GD9} + C_{GD7}}}$$

*(Why no $(1 + g_{m7}R_{out})$ factor on $C_{GD7}$ here? The low-frequency Miller product $R_A(1 + g_{m7}R_{out})C_{GD7} \approx R_A C_{GD7} + K R_{out}C_{GD7}$ belongs to the low-frequency output time constant in Step 3, not to the high-frequency pole $\omega_m$. Placing $(1 + g_{m7}R_{out})C_{GD7}$ inside $C_A$ applies a $\omega \ll \omega_{out}$ gain factor at $\omega \gg \omega_{out}$ and underestimates $\omega_m$ by roughly an order of magnitude.)*

With $R_A \approx 1/g_{m11}$ small, $\omega_m$ is normally at a **high frequency**, near the transit frequency of $M_{11}$ (lowered by the extra capacitance of $M_7$ and $M_9$). By symmetry, node B has the same pole with indices $12, 8, 10$.

### Step 5 — The mirror pole comes with a zero

The signal reaches $V_{out1}$ along two parallel paths: directly through $M_5$ (from X), and through $M_9 \to M_{11} \to M_7$ (from Y), which alone contains the mirror pole $\omega_m$. The total effective output-stage transconductance is proportional to

$$g_{m5} + \frac{K g_{m9}}{1 + s/\omega_m} = (g_{m5} + K g_{m9})\,\frac{1 + s/\omega_z}{1 + s/\omega_m}, \qquad \omega_z = \omega_m\,\frac{g_{m5} + K g_{m9}}{g_{m5}}.$$

For equal path contributions ($K g_{m9} = g_{m5}$), $\omega_z = 2\omega_m$: a left-half-plane zero at twice the mirror pole, as in a differential pair with an active current-mirror load, so the high-frequency pole-zero doublet only mildly affects the response.

### Step 6 — Summary and consequence

| Node | Small-signal resistance | Main capacitances | Pole magnitude |
|---|---|---|---|
| X, Y | $r_{O1}\parallel r_{O3}$ (large) | $C_{GS5}$, $C_{GS10}$, junctions, $(1 + A_2)C_{GD5}$, $(1 + g_{m10}/g_{m12})C_{GD10}$ | low |
| $V_{out1}$, $V_{out2}$ | $r_{O5}\parallel r_{O7}$ | $C_L + C_{DB5} + C_{GD5} + C_{DB7} + C_{GD7}$ (split upward if $C_{GD5}$ is large) | low |
| Mirror nodes A, B | $\approx 1/g_{m11}$ (small) | $C_{GS11} + C_{GS7} + C_{DB11} + C_{DB9} + C_{GD9} + C_{GD7}$ | high (with a LHP zero near $2\omega_m$) |

Without compensation, the first two poles leave poor phase margin in feedback (the parasitic $C_{GD5}$ is far too small relative to $C_L$ to stabilize the op amp), so explicit frequency compensation (e.g., Miller capacitors across $M_5$/$M_6$) is required before closed-loop operation.

### Result

With $K \equiv g_{m7}/g_{m11}$ and $A_2 = (g_{m5} + K g_{m9})(r_{O5}\parallel r_{O7})$:

1. **First-stage outputs X, Y:** $\omega_X \approx \dfrac{1}{(r_{O1}\parallel r_{O3})\,C_X}$, where $C_X \approx C_{GS5} + C_{GS10} + C_{DB1} + C_{GD1} + C_{DB3} + C_{GD3} + (1 + A_2)C_{GD5} + \left(1 + \dfrac{g_{m10}}{g_{m12}}\right)C_{GD10}$.
2. **Outputs $V_{out1}$, $V_{out2}$:** $\omega_{out} \approx \dfrac{1}{(r_{O5}\parallel r_{O7})(C_L + C_{DB5} + C_{GD5} + C_{DB7} + C_{GD7})}$ (pushed higher by pole splitting when $(1 + A_2)C_{GD5}$ is large).
3. **Mirror nodes A, B** (gates of $M_{11}/M_7$, $M_{12}/M_8$): $\omega_m \approx \dfrac{g_{m11}}{C_{GS11} + C_{GS7} + C_{DB11} + C_{DB9} + C_{GD9} + C_{GD7}}$, a high-frequency pole accompanied by a left-half-plane zero at $\omega_z = \omega_m(g_{m5} + K g_{m9})/g_{m5}$ ($\approx 2\omega_m$ for equal path contributions).

**Common mistake.** Assigning a large resistance ($r_{O9}$ or $r_{O11}$) to the mirror node. The diode-connected $M_{11}$ makes it a low-impedance node ($\approx 1/g_{m11}$); the drains of $M_9$/$M_{10}$ are *not* high-impedance nodes.

**Common mistake.** Applying the low-frequency Miller factor $(1 + g_{m7}R_{out})$ to $C_{GD7}$ in $C_A$ when estimating $\omega_m$. Because $\omega_m \gg \omega_{out}$, $V_{out1}$ is already bypassed to ac ground near $\omega_m$, so $C_{GD7}$ contributes only $C_{GD7}$ (not $(1 + g_{m7}R_{out})C_{GD7}$) to the mirror pole.

**Common mistake.** Listing a pole at the common-source node of $M_1$/$M_2$, which is a virtual ground for differential signals.

**Common mistake.** Leaving out the Miller multiplication of $C_{GD5}$ at X: bridging a gain of $A_2$, it appears multiplied by about $1 + A_2$ and can dominate $C_X$.
