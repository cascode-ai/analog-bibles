# Detailed solution - G073

In the modified circuit, $R_L$ connects the two drains, $R_E$ connects the two sources, and each source has its own ideal bias current source $I_{EE}$. For small-signal analysis, the fixed supply rail is at AC ground and the ideal current sources are open circuits. At the saturation bias point, neglecting body effect and taking $\lambda=0$ gives the MOS small-signal model
$$
i_d=g_mv_{gs},
$$
where $i_d$ is the incremental current from drain to source and $v_{gs}$ is the incremental gate-to-source voltage.

### Step 1 — Differential-mode half circuit

For pure differential excitation,
$$
v_{i1}=\frac{v_{id}}2,\qquad v_{i2}=-\frac{v_{id}}2.
$$
By symmetry, the incremental voltages at the two ends of each bridging resistor are equal in magnitude and opposite in sign. Their average is zero, so the midpoints of $R_L$ and $R_E$ are virtual AC grounds. In the left half circuit, $R_L/2$ connects the drain to AC ground, and $R_E/2$ connects the source to AC ground. Since $R_C$ also connects the drain to AC ground, the total drain load is
$$
R_D'=R_C\parallel\frac{R_L}{2}.
$$

### Step 2 — Differential-mode gain

The gate draws no current. Applying Kirchhoff's current law at the source node, the incremental current flowing from the transistor into $R_E/2$ is $i_d$. Thus
$$
i_d=g_mv_{gs},\qquad v_s=i_d\frac{R_E}{2},
$$
where $v_s$ is the left source voltage relative to AC ground. Writing $v_g$ for the left gate voltage and using $v_g=v_{gs}+v_s$ gives
$$
v_g=v_{gs}\left(1+g_m\frac{R_E}{2}\right),
\qquad
\frac{i_d}{v_g}=\frac{g_m}{1+g_mR_E/2}.
$$
Thus the effective transconductance from the half-circuit gate voltage to drain current is
$$
G_m=\frac{g_m}{1+g_mR_E/2}.
$$

An increase in $i_d$ pulls the drain voltage down through $R_D'$, giving the negative sign in
$$
v_{o1}=-i_dR_D'
=-\frac{g_m}{1+g_mR_E/2}\left(R_C\parallel\frac{R_L}{2}\right)v_g.
$$
Here $v_g=v_{id}/2$ and, by antisymmetry, $v_{o1}=v_{od}/2$. The factors of one half cancel, giving
$$
A_{dm}=\frac{v_{od}}{v_{id}}
=-\frac{g_m\left(R_C\parallel\tfrac{R_L}{2}\right)}
{1+g_mR_E/2}.
$$

### Step 3 — Common-mode gain

For pure common-mode excitation,
$$
v_{i1}=v_{i2}=v_{ic}.
$$
Both drain voltages are equal by symmetry, so $R_L$ has zero small-signal voltage and carries no current. Both source voltages are also equal, so $R_E$ carries no current. In the common-mode half circuit, the ideal bias current source is an open circuit, leaving no path for incremental transistor current at the source node.

Kirchhoff's current law at the source node therefore gives
$$
i_d=g_mv_{gs}=0.
$$
For nonzero $g_m$, this means $v_{gs}=0$. The drain current does not change, so the incremental voltage across each $R_C$ is zero. Hence
$$
v_{o1}=v_{o2}=0,\qquad
A_{cm}=\frac{v_{oc}}{v_{ic}}=0.
$$

Under these ideal assumptions, the common-mode rejection ratio is infinite. Since the gates draw no current, each MOS input resistance is infinite. If the square-law bias relation is used, the transconductance of each transistor biased at $I_{EE}$ is
$$
g_m=\sqrt{2\mu_nC_{ox}(W/L)I_{EE}}.
$$
