# Golden Solution - R468

## Reference answer

Let $K \equiv g_{m7}/g_{m11} = (W/L)_7/(W/L)_{11}$ be the $M_{11}$–$M_7$ (and $M_{12}$–$M_8$) current-mirror gain ratio, and let $A_2 = (g_{m5} + K g_{m9})(r_{O5}\parallel r_{O7})$ be the low-frequency voltage gain magnitude from node X to $V_{out1}$ (with $v_Y = -v_X$). By differential symmetry, the common-source node of $M_1$/$M_2$ is an ac virtual ground and contributes no differential pole; the three major poles are associated with nodes X/Y, the outputs $V_{out1}$/$V_{out2}$, and the mirror gate/drain nodes of $M_{11}$/$M_7$ and $M_{12}$/$M_8$:

1. **Nodes X and Y (first-stage outputs):**
   $$\omega_X \approx \frac{1}{(r_{O1}\parallel r_{O3})\,C_X}$$
   with
   $$C_X \approx C_{GS5} + C_{GS10} + C_{DB1} + C_{GD1} + C_{DB3} + C_{GD3} + (1 + A_2)C_{GD5} + \left(1 + \frac{g_{m10}}{g_{m12}}\right)C_{GD10}.$$
   Usually **low**, because $r_{O1}\parallel r_{O3}$ is large and $C_{GD5}$ undergoes Miller multiplication by $1 + A_2$.
2. **Output nodes ($V_{out1}$ and $V_{out2}$):**
   $$\omega_{out} \approx \frac{1}{(r_{O5}\parallel r_{O7})(C_L + C_{DB5} + C_{GD5} + C_{DB7} + C_{GD7})}.$$
   Also relatively **low** when $C_L$ is large. *(Note: when $(1+A_2)C_{GD5}$ is significant at X, $C_{GD5}$ introduces pole splitting—lowering the dominant pole toward $\omega_{p1} \approx [R_X C_X + R_{out}(C_{out} + K C_{GD7})]^{-1}$ and pushing the second pole above $1/(R_{out}C_{out})$ toward $\omega_{p2} \approx \dfrac{R_X C_X + R_{out}C_{out}}{R_X R_{out}[C_{X0}C_{out0} + C_{GD5}(C_{X0} + C_{out0})]}$, where $C_{X0}$ and $C_{out0}$ are the non-Miller capacitances at X and $V_{out1}$ excluding $C_{GD5}$.)*
3. **Mirror nodes (gates of $M_{11}$/$M_7$ and $M_{12}$/$M_8$):**
   $$\omega_m \approx \frac{g_{m11}}{C_{GS11} + C_{GS7} + C_{DB11} + C_{DB9} + C_{GD9} + C_{GD7}}.$$
   Typically at a **high frequency**, since the node resistance is only $(1/g_{m11})\parallel r_{O11}\parallel r_{O9} \approx 1/g_{m11}$. Because $\omega_m \gg \omega_X, \omega_{out}$, nodes Y and $V_{out1}$ are already bypassed to ac ground near $\omega_m$, so $C_{GD7}$ and $C_{GD9}$ are **not** Miller-multiplied at $\omega_m$ (and $C_{GD11}$ is shorted by the diode connection of $M_{11}$).

- **Mirror-path zero (additional note):** Because $\omega_m$ affects only the $M_9$–$M_{11}$–$M_7$ path while $M_5$ bypasses it, $\omega_m$ is accompanied by a left-half-plane zero at $\omega_z = \omega_m(g_{m5} + K g_{m9})/g_{m5}$ ($\omega_z = 2\omega_m$ when the two paths contribute equally, as in a differential pair with an active current-mirror load).
- **Stability consequence:** Without compensation, the two low-frequency poles leave poor phase margin in feedback (even with parasitic pole splitting from $C_{GD5}$, since $C_{GD5} \ll C_L$), so the op amp requires explicit frequency compensation (e.g., Miller capacitors across $M_5$/$M_6$).

## Grading notes

+2: identifies all three major pole nodes (X/Y, outputs $V_{out1}$/$V_{out2}$, and mirror gate/drain nodes of $M_{11}$/$M_7$ and $M_{12}$/$M_8$) with resistances $r_{O1}\parallel r_{O3}$, $r_{O5}\parallel r_{O7}$, and $\approx 1/g_{m11}$ (or their matched right-side equivalents), and reasonable capacitance lists (Miller multiplication of $C_{GD5}$ at X is a plus; for the second pole, either the standard node-associated estimate $\omega_{out} \approx 1/[(r_{O5}\parallel r_{O7})C_{out}]$ or the pole-splitting estimate is acceptable; at $\omega_m$, $C_{GD7}$ is not Miller-multiplied by $1 + g_{m7}R_{out}$). Mentioning the mirror-path zero is a helpful bonus and is not required for +2. +1: correct three nodes and resistances with incomplete capacitance lists (e.g., omitting Miller multiplication of $C_{GD5}$/$C_{GD10}$ at X, dropping minor junction/overlap caps, or applying a low-frequency Miller factor to $C_{GD7}$ at $\omega_m$), or a minor matched-index labelling slip (e.g., writing $r_{O2}\parallel r_{O3}$ at node X, since $M_1$/$M_2$ are matched). 0: two of the three poles right (node, resistance, and reasonable capacitance). -1: only one of the three poles right, or major resistance errors on two poles without fundamental topology misreads. -2 (asserted as fact): assigning a high resistance ($r_O$) to the diode-connected mirror node (treating the drains of $M_9$/$M_{10}$ as high-impedance nodes), or assigning a major differential pole to the common-source node of $M_1$/$M_2$ (a differential virtual ground).
