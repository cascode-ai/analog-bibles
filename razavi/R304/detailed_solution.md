# Detailed solution - R304

### Model the two transistor currents

The NMOS source is grounded and the PMOS source is at the supply, which is AC ground. Both gates are at A and their drains share the output. For an increase in $V_A$, the NMOS draws more current and the PMOS supplies less. Both changes count as a current leaving the output. The combined incremental current is $g_mV_A$, where $g_m=g_{m1}+g_{m2}$. The stated $\lambda=\gamma=0$ removes output conductance and body transconductance. Only $C_1$ and $C_2$ are retained.

<!-- diagram: diagram-01.cir -->

### Solve the two current balances

The gate branches draw no signal current. The current through $C_1$ into A thus flows through $C_2$ into the output and equals the current drawn by the transistor pair:

$$
sC_1(V_{in}-V_A)=sC_2(V_A-V_{out})=g_mV_A .
$$

The first and last terms give $V_A/V_{in}=sC_1/(sC_1+g_m)$. The middle term gives $V_{out}=V_A[1-g_m/(sC_2)]$. Multiplying yields

$$
H(s)=\frac{V_{out}}{V_{in}}=
\frac{C_1}{C_2}\,\frac{sC_2-g_m}{sC_1+g_m},\qquad g_m=g_{m1}+g_{m2}.
$$

The single pole is at $-g_m/C_1$, and the zero at $+g_m/C_2$ is in the right half plane.

### Take the two frequency limits

Set $s=j\omega$. At low nonzero frequency $V_A/V_{in}\to0$, and the equal capacitor currents reduce to $sC_1V_{in}\simeq-sC_2V_{out}$. At precisely DC the capacitors are open and the isolated small-signal output has no prescribed value. The requested result is the limit as $\omega\to0$.

At high frequency $V_A/V_{in}\to1$. The branch current tends to $g_mV_{in}$ for fixed $V_{in}$, so the voltage drops $I/(sC_1)$ and $I/(sC_2)$ both tend to zero.

$$
\lim_{\omega\to0}\frac{V_{out}}{V_{in}}=-\frac{C_1}{C_2},\qquad
\lim_{\omega\to\infty}\frac{V_{out}}{V_{in}}=+1.
$$
