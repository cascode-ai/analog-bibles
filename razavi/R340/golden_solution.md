# Golden Solution - R340

## Reference answer

With $K_2 \equiv R_S + R_F + g_{m1}R_FR_S$:
$$\overline{V_{n,in}^2} = \frac{4kT\left[\gamma g_{m1}R_F^2 + R_F + R_S(1+g_{m1}R_F)^2 + \gamma g_{m2}K_2^2\right]}{\left(g_{m1}R_F + g_{m2}K_2\right)^2}$$

- $M_2$'s drain current into the output is $-g_{m2}V_{in} + I_{n2}$ (PMOS, source at $V_{DD}$). As in a current-source-loaded stage, the net current through $M_1$ and $R_F$ equals this current and flows through $R_S$: $V_S = R_S(I_{n2} - g_{m2}V_{in}) + V_{n,RS}$.
- $V_{out} = -g_{m1}R_FV_{in} + (1+g_{m1}R_F)V_S + R_F(I_{n2} - g_{m2}V_{in} - I_{n1} - I_{n,RF})$.
- Signal gain: $A_v = -(g_{m1}R_F + g_{m2}K_2)$ ($M_2$ now adds signal current too). Noise coefficients: $I_{n1}, I_{n,RF}$: $-R_F$; $V_{n,RS}$: $1+g_{m1}R_F$; $I_{n2}$: $K_2$. Summing the uncorrelated source PSDs weighted by their squared coefficients and dividing by $A_v^2$ gives the result.
- Check: $g_{m2} \to 0$ removes the $M_2$ terms and gives the single-transistor result $4kT[\gamma/g_{m1} + 1/(g_{m1}^2R_F) + R_S(1+g_{m1}R_F)^2/(g_{m1}R_F)^2]$.

## Grading notes

- +2: expression algebraically equivalent to the reference, with the enlarged gain magnitude $|A_v| = g_{m1}R_F + g_{m2}K_2 = g_{m1}R_F + g_{m2}(R_S + R_F + g_{m1}R_FR_S)$ (recognizing that $M_2$ also amplifies $V_{in}$) and all four uncorrelated noise contributions ($M_1$, $R_F$, $R_S$, $M_2$) properly weighted (with transresistance $K_2$ for $M_2$).
- +1: correct small-signal topology and enlarged gain structure (both $M_1$ and $M_2$ amplify the input with $K_2$), with an isolated algebraic slip in one noise coefficient or one omitted noise source while the remaining terms and gain are sound.
- 0: half-right physically — either (a) the full four-term output noise PSD (including $K_2 = R_S + R_F + g_{m1}R_FR_S$) is derived correctly, but $M_2$'s signal contribution to the gain is omitted so $|A_v| = g_{m1}R_F$ (as if $M_2$ were a fixed-bias current source), with the rest of the analysis sound; or (b) the enlarged gain $A_v = -(g_{m1}R_F + g_{m2}K_2)$ is derived correctly, while multiple output-noise terms are wrong (e.g., referring $I_{n2}$ through $R_F$ instead of $K_2$ together with another omitted or incorrect noise term).
- -2 (asserted as fact): fundamental topology misreading (such as taking $R_F$ from output to ground or $M_2$ as diode-connected), wrong noise-superposition physics (adding noise amplitudes linearly instead of summing uncorrelated mean-square PSDs), dimensionally inconsistent terms, or omitting $M_2$'s signal gain contribution while also getting the output noise wrong (e.g., treating $M_2$ as a noiseless ideal current source or failing to obtain $K_2$).
