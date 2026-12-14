# Detailed solution - R293

### Apply the port test source

Apply test voltage $V_x$ and take $I_x$ positive into the input. Let A be the gate at the junction of $C_1$ and $C_2$, and D the drain. The source is grounded, so the saturation model gives a drain current $g_mV_A$ flowing from D to ground. Ideal $I_1$ has zero signal current, and $\lambda=0$ gives zero output conductance.

<!-- diagram: diagram-01.cir -->

### Use the gate and drain current balances

The gate draws no signal current. At A the current from $C_1$ therefore equals the current leaving through $C_2$, and at D this current equals the controlled drain current:

$$
I_x=sC_1(V_x-V_A)=sC_2(V_A-V_D)=g_mV_A .
$$

Solve $V_A=I_x/g_m$ and substitute into $V_x=V_A+I_x/(sC_1)$:

$$
Z_{in}=\frac{V_x}{I_x}=\frac1{g_m}+\frac1{sC_1}.
$$

The value of the connected $C_2$ determines the internal drain voltage through $V_D=V_A-I_x/(sC_2)$. The ratio $V_A/I_x$ depends only on $g_m$. At $s=0$, the input is open in the limiting sense because of $C_1$.
