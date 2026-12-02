# Golden Solution - R149

## Reference answer

The glitch amplitude at a fast clock edge is 273 mV. With $C_c=10$ fF between the lines and $C_g=100$ fF to ground, charge conservation gives

$$\Delta V_X=\Delta V_{CK}\frac{C_c}{C_c+C_g}=\pm(3\ \mathrm{V})\frac{10}{110}=\pm 0.273\ \mathrm{V}.$$

The jump is positive on rising edges and negative on falling edges. It decays with $\tau=(R_D\parallel r_{O1})(110\ \mathrm{fF})$.

## Grading notes

- +2: Approximately 0.27 V (±5%) from applying $C_c/(C_c+C_g)$ to the 3 V step.
- +1: 0.30 V from omitting $C_c$ in the denominator, or the correct divider with an arithmetic slip.
- 0: Correct mechanism (capacitive coupling of the clock edge) without a valid number.
- -2 (asserted as fact): The full 3 V at $V_X$, an inverted divider (about 2.7 V), or zero glitch because $M_1$ is assumed to hold $V_X$.
