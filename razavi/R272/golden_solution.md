# Golden Solution - R272

## Reference answer

Use the saturation small-signal model. Y is the gate/drain node of $M_3$, $s$ is complex frequency, and the test current is positive into the input port.

Neglecting channel-length modulation: $Z_{in} = -\dfrac{g_{m3} + sC_1}{g_{m1}g_{m2}} = -\dfrac{g_{m3}}{g_{m1}g_{m2}} - s\dfrac{C_1}{g_{m1}g_{m2}}$, i.e., a negative resistance $-g_{m3}/(g_{m1}g_{m2})$ (= $-1/g_{m1}$ if $M_2$ and $M_3$ are identical) in series with a negative inductance $L = -C_1/(g_{m1}g_{m2})$.

- A test voltage $v_{in}$ at the input drives $M_1$'s gate; its current $g_{m1}v_{in}$ is drawn from node Y, loaded by the diode $M_3$ and $C_1$: $v_Y = -g_{m1}v_{in}/(g_{m3} + sC_1)$.
- $M_2$ (gate at Y) pushes the current $-g_{m2}v_Y$ into the input node. Since $I_1$ is ideal, the input current is $i_{in} = g_{m2}v_Y = -\dfrac{g_{m1}g_{m2}}{g_{m3}+sC_1}v_{in}$: positive feedback gives a negative dc input conductance.
- With $r_O$ included: $Z_{in} = r_{O2}\,\Big\|\,\Big[-\dfrac{g_{m3} + 1/r_{O1} + 1/r_{O3} + sC_1}{g_{m1}g_{m2}}\Big]$.

The series branch has inductance $-C_1/B$. With $B=g_{m1}g_{m2}$, $G=g_{m3}+1/r_{O1}+1/r_{O3}$, $g=1/r_{O2}$, combining the parallel branches and taking the imaginary part gives

$$Z_{in}=\frac{G+sC_1}{g(G+sC_1)-B},\qquad \frac{\operatorname{Im}Z_{in}(j\omega)}{\omega}=\frac{-BC_1}{(gG-B)^2+(g\omega C_1)^2}.$$

For $gG\ne B$, the low-frequency port inductance is $-BC_1/(gG-B)^2$.

## Grading notes

+2: $Y_{in} = -g_{m1}g_{m2}/(g_{m3}+sC_1)$ or equivalent $Z_{in}$, with the inductance identified as $-C_1/(g_{m1}g_{m2})$ in series with a negative resistance ≈ $-g_{m3}/(g_{m1}g_{m2})$. Including $r_O$ terms correctly is fine. +1: correct $Z_{in}$ but the inductive component not explicitly identified, or a factor such as $g_{m3}$ vs $g_{m2}$ swapped in the resistive term only. 0: correct loop analysis with a sign error that makes the inductance positive, flagged as uncertain. -2 (asserted as fact): a positive inductance $C_1/(g_{m1}g_{m2})$ claimed as the answer, $Z_{in}$ purely capacitive, or $Z_{in} = 1/g_{m1}$ ignoring the feedback.
