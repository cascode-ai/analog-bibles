# Golden Solution - R197

## Reference answer

$$A_v=-\frac{g_{m1}}{g_{m3}+1/r_{O1}+1/r_{O3}+2/R_1}.$$

In the differential half circuit, $P$ and the midpoint of $R_1$ are at AC ground. Each output sees $1/g_{m3}$, both output resistances and $R_1/2$ in parallel. The sign corresponds to left minus right output.

## Grading notes

- +2: The stated expression or an equivalent form. Accept a magnitude-only answer or a labelled equal-parameter special case accompanying the general result.
- +1: Omits one $r_O$, or gives the correct half circuit with a single $g_m$ and $r_O$ imposed on all devices, e.g. $-g_m/(g_m+2/r_O+2/R_1)$.
- 0: Uses $R_1$ in parallel in place of $R_1/2$.
- -2 (asserted as fact): Treats the diode loads as current sources, puts $R_1$ in series, or ignores $R_1$.
