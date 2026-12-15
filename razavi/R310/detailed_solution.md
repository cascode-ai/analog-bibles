# Detailed solution - R310

### Step 1 — Find the impedance seen at the source of $M_2$

Call the drain of $M_1$ and source of $M_2$ node X. Take $V_{DD}$, the fixed gate bias $V_{b2}$ and the body of $M_2$ as AC grounds. Write $g_T=g_{m2}+g_{mb2}$ and model $I_1$ by its small-signal output resistance $R_L$. Looking into $M_2$ alone, apply $V_X$ and take $I_X$ as positive into its source.

<!-- diagram: diagram-01.cir -->

The same current leaves the drain into the load $Z_L=R_L\parallel 1/(sC_L)$, so $V_{out}=I_XZ_L$. The drain-to-source current of $M_2$ is $-I_X$. Since both the gate-to-source and body-to-source voltages are $-V_X$, the small-signal current equation is

$$
-I_X=-g_TV_X+\frac{I_XZ_L-V_X}{r_{O2}},\qquad
I_X\left(1+\frac{Z_L}{r_{O2}}\right)=\left(g_T+\frac{1}{r_{O2}}\right)V_X.
$$

Solving for $Z_X=V_X/I_X$ gives

$$
Z_X=\frac{r_{O2}+Z_L}{1+g_T r_{O2}},\qquad
Z_L=\frac{R_L}{1+sR_LC_L}.
$$

### Step 2 — Compare the load at DC and in the frequency band of interest

At DC, $C_L$ is open and $Z_L=R_L$. If $R_L\gg r_{O2}$, the load term dominates the numerator of $Z_X$. In the complete circuit $M_1$ also presents $r_{O1}$ at X, which limits the total impedance there to $r_{O1}\parallel Z_X$, even as $R_L\to\infty$.

At $s=j\omega$, $|Z_L|=R_L/\sqrt{1+(\omega R_LC_L)^2}\le1/(\omega C_L)$ for $\omega>0$. The condition $\omega C_Lr_{O2}\gg1$ ensures $|Z_L|\ll r_{O2}$, so its contribution to $Z_X$ is small. If also $g_T r_{O2}\gg1$, the source impedance approaches $1/g_T$. Increasing $C_L$ moves this condition to a lower frequency. Here “relatively large” means that it is met in the band where $C_{GD1}$ materially loads the input, typically near the input pole when the drive has a finite series resistance.

### Step 3 — Use the local voltage gain to find the input admittance

The current entering $C_{GD1}$ from the gate of $M_1$ is $sC_{GD1}(V_{G1}-V_X)$. Dividing by $V_{G1}$ gives its input admittance. Use the local gain estimated with the capacitor's loading omitted to first order. KCL at X then balances the current $g_{m1}V_{G1}$ against the currents through $r_{O1}$ and $Z_X$.

$$
A_X(s)\approx -g_{m1}(r_{O1}\parallel Z_X),\qquad
Y_{GD1}=sC_{GD1}(1-A_X).
$$

When $Z_X\approx1/g_T$ and $r_{O1}\gg 1/g_T$, the gain is approximately $-g_{m1}/g_T$. The input capacitance associated with this admittance is therefore $C_{GD1}$ times

$$
1-A_X\approx 1+\frac{g_{m1}}{g_{m2}+g_{mb2}}.
$$

The DC gain from the gate to X can be substantially larger, but for finite $R_L$ and $r_{O1}$ the capacitor admittance tends to zero as $s\to0$. The estimate uses the gate-to-X gain in the band where the capacitor contributes appreciable current.
