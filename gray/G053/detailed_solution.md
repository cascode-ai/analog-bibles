# Detailed Solution - G053

### 1. Determine the effective length and oxide capacitance

Use the saturation square-law model for the given bias. The effective channel length accounts for the lateral diffusion $L_d$ under the gate at both the source and the drain:
$$
L_{\mathrm{eff}}=L-2L_d=0.100\ \mu\mathrm m-2(0.005\ \mu\mathrm m)
=0.090\ \mu\mathrm m,\qquad \frac{W}{L_{\mathrm{eff}}}=\frac{0.50}{0.090}\approx5.56.
$$

The oxide capacitance per unit area is $C_{ox}=\varepsilon_{ox}/t_{ox}$, where $\varepsilon_{ox}\approx3.45\times10^{-11}\ \mathrm{F/m}$ for silicon dioxide. With $t_{ox}=25\ \text{Å}=2.5\times10^{-9}\ \mathrm m$,
$$
C_{ox}=\frac{3.45\times10^{-11}\ \mathrm{F/m}}{2.5\times10^{-9}\ \mathrm m}
\approx1.38\times10^{-2}\ \mathrm{F/m^2}
=13.8\ \mathrm{fF}/\mu\mathrm m^2.
$$
The process transconductance parameter is $k'=\mu_n C_{ox}$. Using $\mu_n=390\ \mathrm{cm^2/(V\,s)}=0.0390\ \mathrm{m^2/(V\,s)}$ gives $k'\approx539\ \mu\mathrm{A}/\mathrm V^2$.

### 2. Calculate $g_m$ and check saturation

Define the overdrive as $V_{ov}=V_{GS}-V_T$, with $V_T$ evaluated at the fixed body bias $V_{BS}=0$. In the main approximation, use the square law for the bias current and account for channel-length modulation when finding the output slope in Step 3. At fixed $V_{DS}$ and $V_{BS}$,
$$
I_D=\frac12 k'\frac{W}{L_{\mathrm{eff}}}V_{ov}^2,\qquad
g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},V_{BS}}
=k'\frac{W}{L_{\mathrm{eff}}}V_{ov}.
$$
Eliminating $V_{ov}$ gives
$$
g_m=\sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D}
=\sqrt{2(539\ \mu\mathrm{A}/\mathrm V^2)(5.56)(100\ \mu\mathrm A)}
\approx0.774\ \mathrm{mA/V}.
$$
The same equations give $V_{ov}=2I_D/g_m\approx0.26\ \mathrm V$. This is positive and below $V_{DS}=1\ \mathrm V$, which verifies saturation in the square-law model. The specified $I_D$ determines the overdrive directly.

### 3. Calculate $r_o$ from the local drain-current slope

At fixed $V_{GS}$ and $V_{BS}$, increasing $V_{DS}$ widens the drain depletion region. The conducting channel shortens by approximately $dX_d$, and the square law makes the current inversely proportional to the conducting length at fixed overdrive. Using $L_{\mathrm{eff}}$ as the length in this local estimate gives
$$
\left.\frac{\partial I_D}{\partial V_{DS}}\right|_{V_{GS},V_{BS}}
\approx \frac{I_D}{L_{\mathrm{eff}}}\left|\frac{dX_d}{dV_{DS}}\right|
=\lambda I_D,\qquad
\lambda=\frac{0.06\ \mu\mathrm m/\mathrm V}{0.090\ \mu\mathrm m}
\approx0.667\ \mathrm{V^{-1}}.
$$
The output resistance is the reciprocal of that slope:
$$
r_o\approx\frac{1}{\lambda I_D}
\approx\frac{1}{(0.667\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}
\approx15\ \mathrm{k\Omega}.
$$

#### Alternative square-law convention

The factor $1+\lambda V_{DS}\approx1.67$ can also be included in the saturation bias equation. It then enters both derivatives through the same current model:
$$
I_D=\frac12 k'\frac{W}{L_{\mathrm{eff}}}V_{ov}^2(1+\lambda V_{DS}),\qquad
V_{ov}=\sqrt{\frac{2I_D}{k'(W/L_{\mathrm{eff}})(1+\lambda V_{DS})}}
\approx0.20\ \mathrm V.
$$
This overdrive also satisfies $0<V_{ov}<V_{DS}$. The gate-voltage derivative is $2I_D/V_{ov}$, since current is quadratic in $V_{ov}$ at fixed $V_{DS}$. The drain-voltage derivative is $\lambda I_D/(1+\lambda V_{DS})$, since $I_D/(1+\lambda V_{DS})$ is the coefficient of the linear factor. Thus $g_m\approx1.0\ \mathrm{mA/V}$ and $r_o=(1+\lambda V_{DS})/(\lambda I_D)\approx25\ \mathrm{k\Omega}$.

### 4. Calculate the gate capacitances

In the standard saturation charge model, the gate-source capacitance includes a contribution $\tfrac23 WL_{\mathrm{eff}}C_{ox}$ from the inversion channel. The intrinsic gate-drain contribution is zero in this approximation because the channel is pinched off at the drain. The gate still overlaps both the source and the drain. Each overlap contributes $WC_{ol}=(0.50\ \mu\mathrm m)(0.10\ \mathrm{fF}/\mu\mathrm m)=0.050\ \mathrm{fF}$. Therefore,
$$
\begin{aligned}
C_{gs}&=\frac23 WL_{\mathrm{eff}}C_{ox}+WC_{ol}\\
&\approx\frac23(0.50\ \mu\mathrm m)(0.090\ \mu\mathrm m)(13.8\ \mathrm{fF}/\mu\mathrm m^2)+0.050\ \mathrm{fF}
\approx0.46\ \mathrm{fF},\\
C_{gd}&=WC_{ol}=0.050\ \mathrm{fF}.
\end{aligned}
$$

### 5. Calculate the gate-leakage current

Multiply the tabulated leakage density $J_G$ by the drawn gate area $WL$:
$$
I_G=J_GWL=(1.2\ \mathrm{nA}/\mu\mathrm m^2)(0.50\ \mu\mathrm m)(0.10\ \mu\mathrm m)
=0.060\ \mathrm{nA}=60\ \mathrm{pA}.
$$
Using the effective channel area $WL_{\mathrm{eff}}$ in the same estimate gives $54\ \mathrm{pA}$.

### Results

| Quantity | Main result |
| --- | ---: |
| $g_m$ | $0.77\ \mathrm{mA/V}$ |
| $r_o$ | $15\ \mathrm{k\Omega}$ |
| $C_{gs}$ | $0.46\ \mathrm{fF}$ |
| $C_{gd}$ | $0.05\ \mathrm{fF}$ |
| $I_G$ | $60\ \mathrm{pA}$ |
