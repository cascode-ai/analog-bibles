# Detailed solution - R294

### Reduce the two transistor branches

Both sources are at AC ground. A positive common gate voltage $V_A$ increases NMOS sink current and reduces PMOS source current. Both changes count as current leaving the common drain D, so the signal current is $G_mV_A$ with $G_m=g_{m1}+g_{m2}$. The drain resistances both connect D to AC ground, giving $R=r_{O1}\parallel r_{O2}$.

<!-- diagram: diagram-01.cir -->

### Solve for the driving-point impedance

With a test voltage $V_x$ and input current $I_x$, the undriven gate branches draw zero input current. The three node relations are

$$
V_x=V_A+\frac{I_x}{sC_1},\qquad
V_D=V_A-\frac{I_x}{sC_2},\qquad
I_x=G_mV_A+\frac{V_D}{R}.
$$

Substituting the middle equation into the last gives $I_x[1+1/(RsC_2)]=(G_m+1/R)V_A$. Therefore

$$
Z_{in}=\frac{1}{sC_1}+\frac{1}{sC_2(1+G_mR)}+\frac{R}{1+G_mR},
\qquad G_m=g_{m1}+g_{m2},\quad R=r_{O1}\parallel r_{O2}.
$$

The term in $C_2$ corresponds to an effective series capacitance $(1+G_mR)C_2$. At high frequency in this model, both input capacitors approach shorts and the remaining input resistance is $R/(1+G_mR)$.
