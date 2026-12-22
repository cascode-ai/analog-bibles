# Golden Solution - G061

## Reference answer

Use the hybrid-$\pi$ small-signal model at the given bias current, neglecting $r_b$ and $r_o$. The dc BIAS source has zero small-signal voltage, and $V_{CC}$ and $-V_{EE}$ are ac ground. The input port is at the base, and the output is the emitter voltage across $R_L$.

$$
g_m=\frac{I_C}{V_T}\approx38.46\ \mathrm{mA/V},
\qquad r_\pi=\frac{\beta_0}{g_m}=5.2\ \mathrm{k\Omega}.
$$

### Input resistance

The emitter current is $(\beta_0+1)$ times the base current. Looking into the base with $R_L$ connected and $R_S$ excluded gives

$$
R_i=r_\pi+(\beta_0+1)R_L
=5.2\ \mathrm{k\Omega}+201(500\ \Omega)
=105.7\ \mathrm{k\Omega}.
$$

### Voltage gain

Include $R_S$ and $R_L$ in the source-to-output gain.

$$
\frac{v_o}{v_s}=
\frac{(\beta_0+1)R_L}{R_S+r_\pi+(\beta_0+1)R_L}
=\frac{100.5\ \mathrm{k\Omega}}{110.7\ \mathrm{k\Omega}}
\approx0.908.
$$

### Output resistance

Set $v_s=0$, leaving the base connected to ac ground through $R_S$. The resistance looking into the transistor's emitter is $(R_S+r_\pi)/(\beta_0+1)$, or about $50.7\ \Omega$. The requested output resistance includes the parallel load.

$$
R_o=\frac{R_S+r_\pi}{\beta_0+1}\parallel R_L
\approx 50.7\ \Omega\parallel500\ \Omega
\approx46.1\ \Omega.
$$

## Grading notes

Apply the load-omission exception first. Award +1 when $R_i$ and $v_o/v_s$ are correct and the only error is reporting the unloaded emitter resistance, about $50.7\ \Omega$, due to omission of $R_L$.

Award +2 when the calculation gives all three results within tolerance. The ranges are $105$–$106\ \mathrm{k\Omega}$ for $R_i$, $0.90$–$0.915$ for $v_o/v_s$, and $45$–$47\ \Omega$ for $R_o$. Using $\beta_0$ in place of $\beta_0+1$ is acceptable when the results stay within these ranges.

Award +1 for a single local equation or arithmetic slip in an otherwise correctly set up calculation when the other two quantities are correct. This includes a substitution slip after correctly including $R_S$ in the output-resistance equation.

Award 0 when at least two requested quantities are incorrect, when the answer provides no usable calculation, or when the sole error is an incorrect circuit or device model outside the load-omission exception. In particular, omitting $R_S$ from the small-signal output model earns 0 even if $R_i$ and $v_o/v_s$ are correct.
