# Golden Solution - R268

## Reference answer

Let $\beta=\mu_n C_{ox}(W/L)$ and $v_T(s)=0.7+0.45(\sqrt{0.9+s}-\sqrt{0.9})$, with voltages in V. Use grounded bulks and retain body effect. For the sketch use $\lambda\approx0$; finite channel-length modulation changes the currents and timing. $V_G$ is the common $M_1/M_2$ gate voltage. Take $v_T(0)<V_b<V_{DD}$ and sufficient final headroom.

- At $t = 0^+$ node X is at the gate/drain voltage of $M_2$ plus $V_{DD}$, i.e., above $V_{DD}$, so $M_3$ is off and $V_Y = V_{DD}$. The diode node (gate of $M_1$, $M_2$) settles at $V_{TH} + \sqrt{I_{REF}/\beta}$: $I_{REF}$ splits equally, half into $M_2$ and half through $C_1$ into $M_1$ (equal $V_{GS}$, both saturated).
- Phase 1: $C_1$ discharges at the constant current $I_{REF}/2$, so $V_X$ falls linearly, slope $-I_{REF}/(2C_1)$, from $V_{TH} + \sqrt{I_{REF}/\beta} + V_{DD}$; $V_Y$ stays at $V_{DD}$.
- Phase 2: when $V_X$ reaches $V_b - V_{TH3}(V_X)$, $M_3$ turns on and gradually takes over $M_1$'s current; the capacitor current decays to zero, $V_X$ settles (slowing down) at $V_b - V_{GS3}(I_{REF})$, and $V_Y$ falls from $V_{DD}$ to $V_{DD} - R_1I_{REF}$.
- Final state: $M_2$ and $M_1$ carry $I_{REF}$, the gate node is at $V_{GS}(I_{REF})$, $C_1$ holds $V_b - V_{GS3} - V_{GS2}$.

At turn-on X keeps its slope and Y leaves its plateau with a horizontal tangent. Finite λ need not give equal initial branch currents.

![X and Y waveforms for the numerical example](/q/R268/solution-waveforms.svg)

## Grading notes

+2: X falling from above the supply, the initial Y plateau, turn-on and final levels. Accept justified finite-λ corrections to branch currents and ramp shape. +1: correct sequence with an error in the initial level, slope, or transition current formula. 0: final values without cutoff or the plateau. −2: assert X rises from the supply, Y falls immediately under normal bias, or C1 connects X to ground.
