# Golden Solution - R198

## Reference answer

Assume symmetric branches with matched transistor pairs and $R_1=R_2$. Use the standard bulk connections, with the NMOS bulks tied to ground and the PMOS bulks tied to $V_{DD}$. Define $A_v=(v_X-v_Y)/(v_{in1}-v_{in2})$, with $X$ and $Y$ the left and right output nodes.

$$
R_{out3}=R_1+r_{O3}\bigl[1+(g_{m3}+g_{mb3})R_1\bigr],
\qquad A_v=-g_{m1}(r_{O1}\parallel R_{out3}).
$$

$R_1$ degenerates the PMOS source. Its gate and bulk are at AC ground, so a source perturbation contributes through both $g_{m3}$ and $g_{mb3}$. The common NMOS source is a virtual ground, making the signed half-circuit gain equal to the differential gain.

## Grading notes

Accept the explicitly stated magnitude $|A_v|$ or the opposite sign when the output is defined as right minus left. If the answer explicitly ties each PMOS bulk to its own source in an isolated well, use the result with the $g_{mb3}$ term omitted because $v_{bs3}=0$.

- +2: Gives the correct $R_{out3}$ for the stated bulk connection and obtains the differential gain using $r_{O1}\parallel R_{out3}$.
- +1: Omits $g_{mb3}$ with the PMOS bulks tied to $V_{DD}$, or omits the additive $R_1$ term.
- 0: Takes $R_{out3}=r_{O3}$ alone.
- -2 (asserted as fact): Uses $R_1$ as a load from output to supply, treats the PMOS as diode-connected, or omits $r_{O1}$ while also giving a wrong $R_{out3}$.
