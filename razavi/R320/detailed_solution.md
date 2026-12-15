# Detailed solution - R320

### 1. Compute the low-frequency gains

<!-- diagram: diagram-01.cir -->

The source S returns to ground through $R_S$, the drain D to the ac-grounded supply through $R_D$, $C_{GS}$ connects the gate to S, and $C_{GD}$ connects the gate to D. Open both capacitors to find the low-frequency gains. In the main estimate, neglect body effect and channel-length modulation. The saturation small-signal current is $i_d=g_m(v_{in}-v_S)$, while $v_S=i_dR_S$ and $v_D=-i_dR_D$. Substituting $v_S$ gives

$$
\frac{i_d}{v_{in}}=\frac{g_m}{1+g_mR_S},\qquad
A_S=\frac{v_S}{v_{in}}=\frac{g_mR_S}{1+g_mR_S},\qquad
A_D=\frac{v_D}{v_{in}}=-\frac{g_mR_D}{1+g_mR_S}.
$$

### 2. Find the input current

The current into the gate is

$$
i_{in}=sC_{GS}(v_{in}-v_S)+sC_{GD}(v_{in}-v_D).
$$

Since each term already contains $s$, to first order in frequency use the gains at $s=0$. The coefficient of $s$ in the input admittance is $C_{in}=C_{GS}(1-A_S)+C_{GD}(1-A_D)$. Substitution gives

$$
C_{in}\simeq
\frac{C_{GS}}{1+g_mR_S}
+C_{GD}\!\left(1+\frac{g_mR_D}{1+g_mR_S}\right).
$$

A positive $A_S$ reduces the voltage across $C_{GS}$. The negative $A_D$ increases the voltage across $C_{GD}$, with the multiplication reduced by the source degeneration. For example, $g_mR_S=2$ and $g_mR_D=10$ give $C_{in}\simeq C_{GS}/3+(1+10/3)C_{GD}$. At $R_S=0$ the result reduces to $C_{GS}+(1+g_mR_D)C_{GD}$.

### 3. Scope of the estimate

If finite $r_O$ and grounded-bulk body effect matter, use $i_d=g_mv_{in}-(g_m+g_{mb})v_S+(v_D-v_S)/r_O$. The same resistor relations then give

$$
\frac{i_d}{v_{in}}=\frac{g_m}{1+(g_m+g_{mb})R_S+(R_D+R_S)/r_O},\qquad
A_S=R_S\,\frac{i_d}{v_{in}},\qquad A_D=-R_D\,\frac{i_d}{v_{in}}.
$$

Use those two gains in the same input-current formula. This method gives the first-order coefficient of admittance about dc. At frequencies where the node gains themselves vary significantly, a single frequency-independent input capacitance is only an approximation.
